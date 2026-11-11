"""Rotas HTTP da API."""

from __future__ import annotations

import os
import secrets
import sqlite3
from typing import Annotated

from fastapi import APIRouter, Depends, Header, HTTPException, Query

from . import repository
from .db import get_connection
from .models import (
    CategoryOut,
    OrderIn,
    OrderOut,
    ProductDetail,
    ProductSummary,
    StoreOut,
)

router = APIRouter(prefix="/api")


def get_db() -> sqlite3.Connection:
    connection = get_connection()
    try:
        yield connection
    finally:
        connection.close()


DB = Annotated[sqlite3.Connection, Depends(get_db)]


def require_admin(x_admin_token: Annotated[str | None, Header()] = None) -> None:
    expected = os.getenv("MOSTRUARIO_ADMIN_TOKEN", "maria-admin")
    if not x_admin_token or not secrets.compare_digest(x_admin_token, expected):
        raise HTTPException(status_code=401, detail="Token de administração inválido")


@router.get("/health", tags=["sistema"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/store", response_model=StoreOut, tags=["loja"])
def get_store(connection: DB) -> StoreOut:
    return repository.get_store(connection)


@router.get("/categories", response_model=list[CategoryOut], tags=["catálogo"])
def get_categories(connection: DB) -> list[dict[str, object]]:
    return repository.list_categories(connection)


@router.get("/products", response_model=list[ProductSummary], tags=["catálogo"])
def get_products(
    connection: DB,
    category: str | None = Query(default=None, max_length=60),
    search: str | None = Query(default=None, max_length=80),
    sort: str = Query(default="relevancia"),
    featured: bool | None = Query(default=None),
    limit: int = Query(default=60, ge=1, le=100),
) -> list[ProductSummary]:
    if sort not in repository.SORT_OPTIONS:
        sort = "relevancia"
    return repository.list_products(
        connection,
        category=category,
        search=search,
        sort=sort,
        featured=featured,
        limit=limit,
    )


@router.get("/products/{slug}", response_model=ProductDetail, tags=["catálogo"])
def get_product(slug: str, connection: DB) -> ProductDetail:
    product = repository.get_product(connection, slug)
    if product is None:
        raise HTTPException(status_code=404, detail="Peça não encontrada")
    return product


@router.post("/orders", response_model=OrderOut, status_code=201, tags=["pedidos"])
def create_order(payload: OrderIn, connection: DB) -> OrderOut:
    return repository.create_order(connection, payload)


@router.get("/orders/{code}", response_model=OrderOut, tags=["pedidos"])
def get_order(code: str, connection: DB) -> OrderOut:
    try:
        return repository.get_order(connection, code.upper())
    except repository.OrderError as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc


@router.get(
    "/admin/orders",
    response_model=list[OrderOut],
    tags=["administração"],
    dependencies=[Depends(require_admin)],
)
def admin_orders(connection: DB, limit: int = Query(default=50, ge=1, le=200)) -> list[OrderOut]:
    return repository.list_orders(connection, limit=limit)
