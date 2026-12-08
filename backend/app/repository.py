"""Consultas e regras de negócio do mostruário."""

from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone

from . import db
from .models import (
    AddressIn,
    CartItemIn,
    ComboTierOut,
    OrderIn,
    OrderItemOut,
    OrderOut,
    ProductDetail,
    ProductSummary,
    ReviewOut,
    StoreOut,
)

SORT_OPTIONS = {
    "relevancia": "featured DESC, sales_week DESC, rating DESC, id ASC",
    "novidades": "id DESC",
    "preco_asc": "price_cents ASC",
    "preco_desc": "price_cents DESC",
    "avaliacao": "rating DESC, review_count DESC",
}


class OrderError(Exception):
    """Erro de negócio ao montar um pedido."""

    def __init__(self, message: str, status_code: int = 400, details: list[str] | None = None):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.details = details or []


def round_to_real(cents: float) -> int:
    """Arredonda para o real mais próximo para exibir preços redondos."""
    return int(round(cents / 100.0)) * 100


def build_combo_tiers() -> list[ComboTierOut]:
    """Faixas de combo por peças diferentes, com chamariz transparente."""
    return [
        ComboTierOut(
            pieces=1,
            percent=0,
            label="1 peça",
            note="Preço cheio, sem desconto de combo.",
        ),
        ComboTierOut(
            pieces=2,
            percent=db.COMBO_PERCENT_TWO,
            label="2 peças diferentes",
            decoy=True,
            note=(
                "Desconto pequeno de 3%: a opção de comparação para o combo "
                "de 3 peças (efeito chamariz)."
            ),
        ),
        ComboTierOut(
            pieces=3,
            percent=db.COMBO_PERCENT_THREE,
            label="3 peças diferentes ou mais",
            highlight=True,
            note=(
                "Melhor desconto: 15% no carrinho, limitado a R$ 150. "
                "Vale para peças de modelos diferentes."
            ),
        ),
    ]


def combo_percent_for(distinct_products: int) -> int:
    if distinct_products >= 3:
        return db.COMBO_PERCENT_THREE
    if distinct_products == 2:
        return db.COMBO_PERCENT_TWO
    return 0


def compute_combo_discount(subtotal_cents: int, distinct_products: int) -> int:
    percent = combo_percent_for(distinct_products)
    if percent <= 0:
        return 0
    return min(
        round_to_real(subtotal_cents * (percent / 100)),
        db.MAX_COMBO_DISCOUNT_CENTS,
    )


def allocate_discount(line_subtotals: list[int], total_discount: int) -> list[int]:
    """Rateia o desconto do combo por linha, preservando o total exato."""
    if total_discount <= 0 or not line_subtotals:
        return [0 for _ in line_subtotals]

    subtotal = sum(line_subtotals)
    if subtotal <= 0:
        return [0 for _ in line_subtotals]

    raw = [line * total_discount / subtotal for line in line_subtotals]
    allocated = [int(value) for value in raw]
    remainder = total_discount - sum(allocated)
    order = sorted(
        range(len(raw)),
        key=lambda index: raw[index] - allocated[index],
        reverse=True,
    )
    for index in order[:remainder]:
        allocated[index] += 1
    return allocated


def _product_summary(row: sqlite3.Row) -> ProductSummary:
    return ProductSummary(
        id=row["id"],
        slug=row["slug"],
        name=row["name"],
        category=row["category"],
        short_description=row["short_description"],
        price_cents=row["price_cents"],
        original_price_cents=row["original_price_cents"],
        image=row["image"],
        image_alt=row["image_alt"],
        colors=json.loads(row["colors"]),
        sizes=json.loads(row["sizes"]),
        stock=row["stock"],
        rating=row["rating"],
        review_count=row["review_count"],
        sales_week=row["sales_week"],
        badge=row["badge"],
        featured=bool(row["featured"]),
    )


def _product_detail(row: sqlite3.Row, reviews: list[ReviewOut]) -> ProductDetail:
    summary = _product_summary(row)
    return ProductDetail(
        **summary.model_dump(),
        description=row["description"],
        composition=row["composition"],
        care=row["care"],
        fit=row["fit"],
        reviews=reviews,
    )


def list_products(
    connection: sqlite3.Connection,
    *,
    category: str | None = None,
    search: str | None = None,
    sort: str = "relevancia",
    featured: bool | None = None,
    limit: int = 60,
) -> list[ProductSummary]:
    clauses: list[str] = []
    params: list[object] = []

    if category and category.lower() != "todos":
        clauses.append("category = ? COLLATE NOCASE")
        params.append(category)

    if search:
        term = f"%{search.strip()}%"
        clauses.append(
            "(name LIKE ? COLLATE NOCASE OR category LIKE ? COLLATE NOCASE "
            "OR short_description LIKE ? COLLATE NOCASE OR description LIKE ? COLLATE NOCASE)"
        )
        params.extend([term, term, term, term])

    if featured:
        clauses.append("featured = 1")

    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    order = SORT_OPTIONS.get(sort, SORT_OPTIONS["relevancia"])
    limit = max(1, min(limit, 100))

    rows = connection.execute(
        f"SELECT * FROM products {where} ORDER BY {order} LIMIT ?",
        (*params, limit),
    ).fetchall()
    return [_product_summary(row) for row in rows]


def get_product(connection: sqlite3.Connection, slug: str) -> ProductDetail | None:
    row = connection.execute("SELECT * FROM products WHERE slug = ?", (slug,)).fetchone()
    if row is None:
        return None

    review_rows = connection.execute(
        "SELECT id, author, rating, title, body, created_at FROM reviews "
        "WHERE product_id = ? ORDER BY created_at DESC",
        (row["id"],),
    ).fetchall()
    reviews = [
        ReviewOut(
            id=review["id"],
            author=review["author"],
            rating=review["rating"],
            title=review["title"],
            body=review["body"],
            created_at=review["created_at"],
        )
        for review in review_rows
    ]
    return _product_detail(row, reviews)


def list_categories(connection: sqlite3.Connection) -> list[dict[str, object]]:
    rows = connection.execute(
        "SELECT category AS name, COUNT(*) AS count FROM products "
        "GROUP BY category ORDER BY category COLLATE NOCASE"
    ).fetchall()
    return [{"name": row["name"], "count": row["count"]} for row in rows]


def get_store(connection: sqlite3.Connection) -> StoreOut:
    return StoreOut(
        name="Ateliê Mariá",
        city="João Pessoa, PB",
        free_shipping_threshold_cents=db.FREE_SHIPPING_THRESHOLD_CENTS,
        flat_shipping_cents=db.FLAT_SHIPPING_CENTS,
        cashback_percent=db.CASHBACK_PERCENT,
        promo_ends_at=db.get_meta(connection, "promo_ends_at"),
        bundle_rules=(
            "2 peças diferentes: 3% de desconto. "
            "3 peças diferentes ou mais: 15% de desconto, limitado a R$ 150. "
            "Frete grátis acima de R$ 199."
        ),
        combo_tiers=build_combo_tiers(),
        max_combo_discount_cents=db.MAX_COMBO_DISCOUNT_CENTS,
    )


def _format_address(address: AddressIn) -> str:
    parts = [
        f"{address.street}, {address.number}",
        address.complement,
        address.district,
        f"{address.city} - {address.state}",
        f"CEP {address.zip}",
    ]
    return " · ".join(part for part in parts if part)


def _order_out(connection: sqlite3.Connection, code: str) -> OrderOut:
    row = connection.execute("SELECT * FROM orders WHERE code = ?", (code,)).fetchone()
    if row is None:
        raise OrderError("Pedido não encontrado", status_code=404)

    items = connection.execute(
        "SELECT product_id, product_name, image, size, color, quantity, "
        "unit_price_cents, discount_cents, line_total_cents "
        "FROM order_items WHERE order_id = ? ORDER BY id",
        (row["id"],),
    ).fetchall()
    combo_pieces = len({item["product_id"] for item in items})

    return OrderOut(
        code=row["code"],
        status=row["status"],
        customer_name=row["customer_name"],
        email=row["email"],
        phone=row["phone"],
        address=row["address"],
        shipping_method=row["shipping_method"],
        notes=row["notes"],
        subtotal_cents=row["subtotal_cents"],
        discount_cents=row["discount_cents"],
        shipping_cents=row["shipping_cents"],
        total_cents=row["total_cents"],
        cashback_cents=row["cashback_cents"],
        combo_pieces=combo_pieces,
        combo_percent=combo_percent_for(combo_pieces) if row["discount_cents"] else 0,
        created_at=row["created_at"],
        items=[OrderItemOut(**dict(item)) for item in items],
        promo_ends_at=db.get_meta(connection, "promo_ends_at"),
    )


def get_order(connection: sqlite3.Connection, code: str) -> OrderOut:
    return _order_out(connection, code)


def list_orders(connection: sqlite3.Connection, limit: int = 50) -> list[OrderOut]:
    rows = connection.execute(
        "SELECT code FROM orders ORDER BY id DESC LIMIT ?", (max(1, min(limit, 200)),)
    ).fetchall()
    return [_order_out(connection, row["code"]) for row in rows]


def create_order(connection: sqlite3.Connection, payload: OrderIn) -> OrderOut:
    if payload.shipping_method == "delivery" and payload.address is None:
        raise OrderError("Informe o endereço de entrega", details=["address"])

    resolved: list[tuple[sqlite3.Row, CartItemIn, int]] = []
    line_subtotals: list[int] = []
    subtotal = 0

    for item in payload.items:
        row = connection.execute("SELECT * FROM products WHERE id = ?", (item.product_id,)).fetchone()
        if row is None:
            raise OrderError(
                "Uma das peças não está mais disponível",
                status_code=409,
                details=[f"Produto {item.product_id} não encontrado"],
            )

        sizes = json.loads(row["sizes"])
        colors = {color["name"] for color in json.loads(row["colors"])}

        if item.size not in sizes:
            raise OrderError(
                f"Tamanho indisponível para {row['name']}",
                status_code=409,
                details=[f"Tamanhos disponíveis: {', '.join(sizes)}"],
            )
        if item.color not in colors:
            raise OrderError(
                f"Cor indisponível para {row['name']}",
                status_code=409,
                details=[f"Cores disponíveis: {', '.join(sorted(colors))}"],
            )
        if item.quantity > row["stock"]:
            raise OrderError(
                f"Estoque insuficiente para {row['name']}",
                status_code=409,
                details=[f"Restam {row['stock']} unidades"],
            )

        line_subtotal = row["price_cents"] * item.quantity
        subtotal += line_subtotal
        line_subtotals.append(line_subtotal)
        resolved.append((row, item, line_subtotal))

    distinct_products = len({item.product_id for item in payload.items})
    uses_unit2 = payload.prototype_version in {"unit2", "unit3"}
    discount = compute_combo_discount(subtotal, distinct_products) if uses_unit2 else 0
    line_discounts = allocate_discount(line_subtotals, discount)

    after_discount = subtotal - discount
    if payload.shipping_method == "delivery":
        shipping = (
            0
            if after_discount >= db.FREE_SHIPPING_THRESHOLD_CENTS
            else db.FLAT_SHIPPING_CENTS
        )
    else:
        shipping = 0

    total = after_discount + shipping
    cashback = int(round(total * (db.CASHBACK_PERCENT / 100))) if uses_unit2 else 0
    address = _format_address(payload.address) if payload.address else "Retirada no ateliê"
    created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")

    try:
        connection.execute("BEGIN IMMEDIATE")
        code = db.new_order_code()
        while connection.execute("SELECT 1 FROM orders WHERE code = ?", (code,)).fetchone():
            code = db.new_order_code()

        cursor = connection.execute(
            """
            INSERT INTO orders (
                code, customer_name, email, phone, address, shipping_method, notes,
                subtotal_cents, discount_cents, shipping_cents, total_cents,
                cashback_cents, status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'recebido', ?)
            """,
            (
                code,
                payload.customer.name,
                payload.customer.email,
                payload.customer.phone,
                address,
                payload.shipping_method,
                payload.notes,
                subtotal,
                discount,
                shipping,
                total,
                cashback,
                created_at,
            ),
        )
        order_id = cursor.lastrowid

        for (row, item, line_subtotal), line_discount in zip(resolved, line_discounts):
            line_total = line_subtotal - line_discount
            updated = connection.execute(
                "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
                (item.quantity, item.product_id, item.quantity),
            )
            if updated.rowcount == 0:
                raise OrderError(
                    f"O estoque de {row['name']} mudou. Revise o carrinho.",
                    status_code=409,
                )
            connection.execute(
                """
                INSERT INTO order_items (
                    order_id, product_id, product_name, image, size, color,
                    quantity, unit_price_cents, discount_cents, line_total_cents
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    order_id,
                    row["id"],
                    row["name"],
                    row["image"],
                    item.size,
                    item.color,
                    item.quantity,
                    row["price_cents"],
                    line_discount,
                    line_total,
                ),
            )

        connection.commit()
    except OrderError:
        connection.rollback()
        raise
    except sqlite3.Error as exc:  # pragma: no cover - caminho de erro raro
        connection.rollback()
        raise OrderError("Não foi possível concluir o pedido. Tente novamente.") from exc

    return _order_out(connection, code)
