import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.main import app  # noqa: E402


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("MOSTRUARIO_DB", str(tmp_path / "mostruario-test.db"))
    monkeypatch.setenv("MOSTRUARIO_ADMIN_TOKEN", "token-de-teste")
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture()
def product(client):
    response = client.get("/api/products/camiseta-essencial-pima")
    assert response.status_code == 200
    return response.json()


def valid_order_many(products, *, quantities=None, shipping_method="pickup", address=None):
    if quantities is None:
        quantities = [1 for _ in products]
    assert len(products) == len(quantities)

    payload = {
        "customer": {
            "name": "Maria Teste",
            "email": "maria@example.com",
            "phone": "83999990000",
        },
        "shipping_method": shipping_method,
        "items": [
            {
                "product_id": product["id"],
                "size": product["sizes"][0],
                "color": product["colors"][0]["name"],
                "quantity": quantity,
            }
            for product, quantity in zip(products, quantities)
        ],
    }
    if address is not None:
        payload["address"] = address
    return payload


def valid_order(product, *, quantity=1, shipping_method="pickup", address=None):
    return valid_order_many(
        [product],
        quantities=[quantity],
        shipping_method=shipping_method,
        address=address,
    )
