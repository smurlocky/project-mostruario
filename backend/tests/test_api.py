from tests.conftest import valid_order, valid_order_many

ADDRESS = {
    "zip": "58000000",
    "street": "Rua das Trincheiras",
    "number": "100",
    "district": "Centro",
    "city": "João Pessoa",
    "state": "PB",
}


def test_health_e_catalogo(client):
    assert client.get("/api/health").json() == {"status": "ok"}

    response = client.get("/api/products")
    assert response.status_code == 200
    products = response.json()
    assert len(products) == 10
    assert products[0]["featured"] is True
    assert "bundles" not in products[0]

    store = client.get("/api/store").json()
    assert [tier["pieces"] for tier in store["combo_tiers"]] == [1, 2, 3]
    assert store["max_combo_discount_cents"] == 15000


def test_filtro_por_categoria_e_busca(client):
    vestidos = client.get("/api/products", params={"category": "Vestidos"}).json()
    assert len(vestidos) == 2
    assert {item["category"] for item in vestidos} == {"Vestidos"}

    busca = client.get("/api/products", params={"search": "linho"}).json()
    assert len(busca) == 1
    assert busca[0]["slug"] == "camisa-linho-areia"


def test_detalhe_traz_avaliacoes_e_combo(client, product):
    assert product["reviews"]
    assert "bundles" not in product

    store = client.get("/api/store").json()
    trio = next(tier for tier in store["combo_tiers"] if tier["pieces"] == 3)
    duo = next(tier for tier in store["combo_tiers"] if tier["pieces"] == 2)
    assert trio["highlight"] is True
    assert duo["decoy"] is True
    assert duo["percent"] == 3
    assert trio["percent"] == 15


def _products(client, *slugs):
    products = []
    for slug in slugs:
        response = client.get(f"/api/products/{slug}")
        assert response.status_code == 200
        products.append(response.json())
    return products


def test_cria_pedido_com_combo_e_baixa_estoque(client):
    products = _products(
        client,
        "camiseta-essencial-pima",
        "camisa-linho-areia",
        "calca-wide-leg-oliva",
    )
    response = client.post("/api/orders", json=valid_order_many(products, quantities=[2, 1, 1]))
    assert response.status_code == 201, response.text
    order = response.json()

    assert order["code"].startswith("MAR-")
    assert order["discount_cents"] > 0
    assert order["combo_pieces"] == 3
    assert order["combo_percent"] == 15
    assert order["shipping_cents"] == 0
    assert order["total_cents"] == order["subtotal_cents"] - order["discount_cents"]
    assert order["cashback_cents"] == round(order["total_cents"] * 0.05)

    updated = client.get("/api/products/camiseta-essencial-pima").json()
    assert updated["stock"] == products[0]["stock"] - 2

    fetched = client.get(f"/api/orders/{order['code']}").json()
    assert fetched["code"] == order["code"]
    assert fetched["combo_percent"] == 15


def test_duas_pecas_diferentes_ganham_tres_por_cento(client):
    products = _products(client, "camiseta-essencial-pima", "camisa-linho-areia")
    response = client.post("/api/orders", json=valid_order_many(products))
    assert response.status_code == 201, response.text
    order = response.json()
    assert order["combo_pieces"] == 2
    assert order["combo_percent"] == 3
    assert order["discount_cents"] == round(order["subtotal_cents"] * 0.03 / 100) * 100


def test_quantidade_do_mesmo_modelo_nao_ganha_combo(client, product):
    response = client.post("/api/orders", json=valid_order(product, quantity=3))
    assert response.status_code == 201, response.text
    order = response.json()
    assert order["combo_pieces"] == 1
    assert order["combo_percent"] == 0
    assert order["discount_cents"] == 0
    assert order["total_cents"] == order["subtotal_cents"]


def test_combo_respeita_teto_de_desconto(client):
    listed = client.get("/api/products").json()
    top = sorted(listed, key=lambda item: item["price_cents"], reverse=True)[:3]
    products = _products(client, *(item["slug"] for item in top))
    response = client.post(
        "/api/orders", json=valid_order_many(products, quantities=[2, 2, 2])
    )
    assert response.status_code == 201, response.text
    order = response.json()
    assert order["subtotal_cents"] > 100000
    assert order["discount_cents"] == 15000


def test_frete_cobrado_abaixo_do_minimo(client, product):
    response = client.post(
        "/api/orders",
        json=valid_order(product, quantity=1, shipping_method="delivery", address=ADDRESS),
    )
    assert response.status_code == 201
    order = response.json()
    assert order["shipping_cents"] == 990
    assert order["total_cents"] == order["subtotal_cents"] + 990


def test_frete_gratis_acima_do_minimo(client):
    products = _products(client, "camiseta-essencial-pima", "camisa-linho-areia")
    response = client.post(
        "/api/orders",
        json=valid_order_many(
            products, shipping_method="delivery", address=ADDRESS
        ),
    )
    assert response.status_code == 201
    order = response.json()
    assert order["combo_percent"] == 3
    assert order["subtotal_cents"] - order["discount_cents"] >= 19900
    assert order["shipping_cents"] == 0


def test_entrega_exige_endereco(client, product):
    response = client.post(
        "/api/orders", json=valid_order(product, shipping_method="delivery")
    )
    assert response.status_code == 400
    assert "endereço" in response.json()["detail"]


def test_tamanho_invalido(client, product):
    payload = valid_order(product)
    payload["items"][0]["size"] = "XGG"
    response = client.post("/api/orders", json=payload)
    assert response.status_code == 409
    assert "Tamanho indisponível" in response.json()["detail"]


def test_estoque_insuficiente(client, product):
    payload = valid_order(product, quantity=20)
    response = client.post("/api/orders", json=payload)
    assert response.status_code == 409
    assert "Estoque insuficiente" in response.json()["detail"]


def test_admin_exige_token(client):
    assert client.get("/api/admin/orders").status_code == 401
    response = client.get("/api/admin/orders", headers={"X-Admin-Token": "token-de-teste"})
    assert response.status_code == 200
