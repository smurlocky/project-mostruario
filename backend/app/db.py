"""Camada de persistência em SQLite (sem ORM, para manter o projeto leve)."""

from __future__ import annotations

import json
import os
import secrets
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

from .seed_data import PRODUCTS, REVIEWS

BASE_DIR = Path(__file__).resolve().parent.parent
DEFAULT_DB_PATH = (
    Path("/tmp/mostruario.db")
    if os.getenv("VERCEL")
    else BASE_DIR / "data" / "mostruario.db"
)

FREE_SHIPPING_THRESHOLD_CENTS = 19900
FLAT_SHIPPING_CENTS = 990
CASHBACK_PERCENT = 5
PROMO_DURATION_DAYS = 7
COMBO_PERCENT_TWO = 3
COMBO_PERCENT_THREE = 15
MAX_COMBO_DISCOUNT_CENTS = 15000


def db_path() -> Path:
    return Path(os.getenv("MOSTRUARIO_DB", DEFAULT_DB_PATH))


def get_connection() -> sqlite3.Connection:
    path = db_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA journal_mode = WAL")
    return connection


SCHEMA = """
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    short_description TEXT NOT NULL,
    description TEXT NOT NULL,
    price_cents INTEGER NOT NULL CHECK (price_cents > 0),
    original_price_cents INTEGER CHECK (original_price_cents IS NULL OR original_price_cents >= price_cents),
    image TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    colors TEXT NOT NULL,
    sizes TEXT NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    rating REAL NOT NULL DEFAULT 0,
    review_count INTEGER NOT NULL DEFAULT 0,
    sales_week INTEGER NOT NULL DEFAULT 0,
    badge TEXT,
    featured INTEGER NOT NULL DEFAULT 0,
    composition TEXT,
    care TEXT,
    fit TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    author TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title TEXT,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    shipping_method TEXT NOT NULL,
    notes TEXT,
    subtotal_cents INTEGER NOT NULL,
    discount_cents INTEGER NOT NULL,
    shipping_cents INTEGER NOT NULL,
    total_cents INTEGER NOT NULL,
    cashback_cents INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'recebido',
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    image TEXT NOT NULL,
    size TEXT,
    color TEXT,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price_cents INTEGER NOT NULL,
    discount_cents INTEGER NOT NULL DEFAULT 0,
    line_total_cents INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
"""


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def seed_if_empty(connection: sqlite3.Connection) -> None:
    total = connection.execute("SELECT COUNT(*) AS total FROM products").fetchone()["total"]
    if total:
        return

    created_at = now_iso()
    for product in PRODUCTS:
        cursor = connection.execute(
            """
            INSERT INTO products (
                slug, name, category, short_description, description,
                price_cents, original_price_cents, image, image_alt,
                colors, sizes, stock, rating, review_count, sales_week,
                badge, featured, composition, care, fit, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                product["slug"],
                product["name"],
                product["category"],
                product["short_description"],
                product["description"],
                product["price_cents"],
                product["original_price_cents"],
                product["image"],
                product["image_alt"],
                json.dumps(product["colors"], ensure_ascii=False),
                json.dumps(product["sizes"], ensure_ascii=False),
                product["stock"],
                product["rating"],
                product["review_count"],
                product["sales_week"],
                product["badge"],
                product["featured"],
                product["composition"],
                product["care"],
                product["fit"],
                created_at,
            ),
        )
        product_id = cursor.lastrowid

        for index, (author, rating, title, body) in enumerate(REVIEWS.get(product["slug"], [])):
            review_date = datetime.now(timezone.utc) - timedelta(days=index * 9 + 3)
            connection.execute(
                """
                INSERT INTO reviews (product_id, author, rating, title, body, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    product_id,
                    author,
                    rating,
                    title,
                    body,
                    review_date.isoformat(timespec="seconds"),
                ),
            )

    promo_end = (datetime.now(timezone.utc) + timedelta(days=PROMO_DURATION_DAYS)).isoformat(
        timespec="seconds"
    )
    connection.execute(
        "INSERT OR IGNORE INTO meta (key, value) VALUES (?, ?)",
        ("promo_ends_at", promo_end),
    )
    connection.commit()


def init_db() -> None:
    connection = get_connection()
    try:
        connection.executescript(SCHEMA)
        seed_if_empty(connection)
    finally:
        connection.close()


def reset_db() -> None:
    path = db_path()
    if path.exists():
        path.unlink()
    for suffix in ("-wal", "-shm"):
        extra = Path(str(path) + suffix)
        if extra.exists():
            extra.unlink()
    init_db()


def get_meta(connection: sqlite3.Connection, key: str) -> str | None:
    row = connection.execute("SELECT value FROM meta WHERE key = ?", (key,)).fetchone()
    return row["value"] if row else None


def new_order_code() -> str:
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    return "MAR-" + "".join(secrets.choice(alphabet) for _ in range(6))
