"""Contratos (schemas) da API."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator


class Color(BaseModel):
    name: str
    hex: str


class ReviewOut(BaseModel):
    id: int
    author: str
    rating: int
    title: str | None = None
    body: str
    created_at: str


class ComboTierOut(BaseModel):
    pieces: int
    percent: int
    label: str
    note: str | None = None
    highlight: bool = False
    decoy: bool = False


class ProductSummary(BaseModel):
    id: int
    slug: str
    name: str
    category: str
    short_description: str
    price_cents: int
    original_price_cents: int | None = None
    image: str
    image_alt: str
    colors: list[Color]
    sizes: list[str]
    stock: int
    rating: float
    review_count: int
    sales_week: int
    badge: str | None = None
    featured: bool


class ProductDetail(ProductSummary):
    description: str
    composition: str | None = None
    care: str | None = None
    fit: str | None = None
    reviews: list[ReviewOut] = Field(default_factory=list)


class CategoryOut(BaseModel):
    name: str
    count: int


class StoreOut(BaseModel):
    name: str
    city: str
    free_shipping_threshold_cents: int
    flat_shipping_cents: int
    cashback_percent: int
    promo_ends_at: str | None = None
    bundle_rules: str
    combo_tiers: list[ComboTierOut]
    max_combo_discount_cents: int


class CartItemIn(BaseModel):
    product_id: int = Field(gt=0)
    size: str = Field(min_length=1, max_length=10)
    color: str = Field(min_length=1, max_length=40)
    quantity: int = Field(ge=1, le=20)


class CustomerIn(BaseModel):
    name: str = Field(min_length=3, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=8, max_length=20)

    @field_validator("name", "phone")
    @classmethod
    def strip_text(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Campo obrigatório")
        return value


class AddressIn(BaseModel):
    zip: str = Field(min_length=8, max_length=9)
    street: str = Field(min_length=3, max_length=160)
    number: str = Field(min_length=1, max_length=20)
    complement: str | None = Field(default=None, max_length=80)
    district: str = Field(min_length=2, max_length=80)
    city: str = Field(min_length=2, max_length=80)
    state: str = Field(min_length=2, max_length=2)


class OrderIn(BaseModel):
    customer: CustomerIn
    address: AddressIn | None = None
    shipping_method: Literal["delivery", "pickup"] = "delivery"
    items: list[CartItemIn] = Field(min_length=1, max_length=30)
    notes: str | None = Field(default=None, max_length=300)
    prototype_version: Literal["base", "unit2", "unit3"] = "unit3"

    @field_validator("items")
    @classmethod
    def unique_items(cls, items: list[CartItemIn]) -> list[CartItemIn]:
        seen: set[tuple[int, str, str]] = set()
        for item in items:
            key = (item.product_id, item.size, item.color)
            if key in seen:
                raise ValueError("Há itens duplicados no carrinho")
            seen.add(key)
        return items


class OrderItemOut(BaseModel):
    product_id: int
    product_name: str
    image: str
    size: str | None = None
    color: str | None = None
    quantity: int
    unit_price_cents: int
    discount_cents: int
    line_total_cents: int


class OrderOut(BaseModel):
    code: str
    status: str
    customer_name: str
    email: str
    phone: str | None = None
    address: str | None = None
    shipping_method: str
    notes: str | None = None
    subtotal_cents: int
    discount_cents: int
    shipping_cents: int
    total_cents: int
    cashback_cents: int
    combo_pieces: int = 0
    combo_percent: int = 0
    created_at: str
    items: list[OrderItemOut]
    promo_ends_at: str | None = None
