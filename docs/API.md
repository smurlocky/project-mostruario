# API — Ateliê Mariá

API REST em FastAPI para catálogo, detalhe de produto, pedidos e administração básica.
Todos os valores monetários são **inteiros em centavos**.

- Base local: `http://127.0.0.1:8000`
- Swagger: `/docs`
- OpenAPI: `/openapi.json`
- Formato: `application/json; charset=utf-8`

## Resumo das rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/health` | verificação de saúde |
| `GET` | `/api/store` | configuração pública da loja |
| `GET` | `/api/categories` | categorias com contagem |
| `GET` | `/api/products` | lista e busca de produtos |
| `GET` | `/api/products/{slug}` | detalhe com avaliações |
| `POST` | `/api/orders` | cria pedido |
| `GET` | `/api/orders/{code}` | consulta pedido pelo código |
| `GET` | `/api/admin/orders` | lista pedidos (token admin) |

## Saúde

```http
GET /api/health
```

```json
{ "status": "ok" }
```

## Loja

```http
GET /api/store
```

```json
{
  "name": "Ateliê Mariá",
  "city": "João Pessoa, PB",
  "free_shipping_threshold_cents": 19900,
  "flat_shipping_cents": 990,
  "cashback_percent": 5,
  "promo_ends_at": "2026-11-16T06:11:09+00:00",
  "bundle_rules": "2 peças diferentes: 3% de desconto. 3 peças diferentes ou mais: 15% de desconto, limitado a R$ 150. Frete grátis acima de R$ 199.",
  "combo_tiers": [
    {
      "pieces": 1,
      "percent": 0,
      "label": "1 peça",
      "note": "Preço cheio, sem desconto de combo.",
      "highlight": false,
      "decoy": false
    },
    {
      "pieces": 2,
      "percent": 3,
      "label": "2 peças diferentes",
      "note": "Desconto pequeno de 3%: a opção de comparação para o combo de 3 peças (efeito chamariz).",
      "highlight": false,
      "decoy": true
    },
    {
      "pieces": 3,
      "percent": 15,
      "label": "3 peças diferentes ou mais",
      "note": "Melhor desconto: 15% no carrinho, limitado a R$ 150. Vale para peças de modelos diferentes.",
      "highlight": true,
      "decoy": false
    }
  ],
  "max_combo_discount_cents": 15000
}
```

`promo_ends_at` é definido no primeiro seed (7 dias) e permanece estável para o banco.

## Categorias

```http
GET /api/categories
```

```json
[
  { "name": "Alfaiataria", "count": 1 },
  { "name": "Calças", "count": 1 },
  { "name": "Camisas", "count": 2 },
  { "name": "Camisetas", "count": 1 },
  { "name": "Casacos", "count": 1 },
  { "name": "Saias", "count": 1 },
  { "name": "Shorts", "count": 1 },
  { "name": "Vestidos", "count": 2 }
]
```

## Produtos

```http
GET /api/products?category=Vestidos&search=midi&sort=relevancia&limit=60
```

### Parâmetros

| Parâmetro | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `category` | string | — | filtra por categoria (case-insensitive); `Todos` é ignorado |
| `search` | string | — | busca em nome, categoria, descrição curta e descrição |
| `sort` | enum | `relevancia` | `relevancia`, `novidades`, `preco_asc`, `preco_desc`, `avaliacao` |
| `featured` | bool | — | quando `true`, retorna apenas destaques |
| `limit` | int | `60` | 1 a 100 |

Ordenações:

- `relevancia`: destaque, vendas na semana, nota e id.
- `novidades`: id decrescente.
- `preco_asc` / `preco_desc`: preço.
- `avaliacao`: nota e quantidade de avaliações.

### Resposta (um item)

```json
{
  "id": 3,
  "slug": "vestido-midi-terracota",
  "name": "Vestido Midi Terracota",
  "category": "Vestidos",
  "short_description": "Viscose fluida com amarração na cintura...",
  "price_cents": 28900,
  "original_price_cents": 34900,
  "image": "/products/vestido-midi.svg",
  "image_alt": "Ilustração de um vestido midi terracota...",
  "colors": [
    { "name": "Terracota", "hex": "#A95534" },
    { "name": "Oliva", "hex": "#6E7450" },
    { "name": "Off-white", "hex": "#F1ECE2" }
  ],
  "sizes": ["P", "M", "G"],
  "stock": 4,
  "rating": 4.9,
  "review_count": 203,
  "sales_week": 61,
  "badge": "Últimas unidades",
  "featured": true
}
```

Os endpoints de produto não retornam `bundles`. As faixas de combo ficam em
`GET /api/store` (`combo_tiers` e `max_combo_discount_cents`) e o desconto é aplicado
sobre o subtotal de peças diferentes no carrinho.

## Detalhe do produto

```http
GET /api/products/vestido-midi-terracota
```

Retorna o mesmo objeto da lista, acrescido de:

```json
{
  "description": "Descrição longa da peça...",
  "composition": "95% viscose, 5% elastano",
  "care": "Lavar à mão...",
  "fit": "Modelagem reta...",
  "reviews": [
    {
      "id": 1,
      "author": "Juliana P.",
      "rating": 5,
      "title": "Recebi elogios o dia todo",
      "body": "Usei num casamento...",
      "created_at": "2026-11-06T12:00:00+00:00"
    }
  ]
}
```

Erro: `404` com `{ "detail": "Peça não encontrada" }`.

## Criar pedido

```http
POST /api/orders
Content-Type: application/json
```

### Corpo

```json
{
  "customer": {
    "name": "Maria de Lourdes",
    "email": "maria@example.com",
    "phone": "83999990000"
  },
  "address": {
    "zip": "58000000",
    "street": "Rua das Trincheiras",
    "number": "100",
    "complement": "Apto 12",
    "district": "Centro",
    "city": "João Pessoa",
    "state": "PB"
  },
  "shipping_method": "delivery",
  "prototype_version": "unit3",
  "items": [
    {
      "product_id": 3,
      "size": "M",
      "color": "Terracota",
      "quantity": 3
    }
  ],
  "notes": "Prefiro receber à tarde."
}
```

- `shipping_method`: `delivery` (padrão) ou `pickup`.
- `prototype_version`: `base`, `unit2` ou `unit3`; padrão `unit3`. Na versão `base`, o
  servidor não aplica descontos de combo nem cashback.
- Em `pickup`, `address` pode ser omitido.
- Itens duplicados (mesmo produto, tamanho e cor) são recusados.
- Quantidade por item: 1 a 20; até 30 itens por pedido.

### Regras aplicadas no servidor

1. Confere existência do produto, tamanho, cor e estoque.
2. Calcula o subtotal com o preço atual do banco.
3. Aplica desconto por linha:
   - 2 unidades = 3%;
   - 3 ou mais = 15%.
4. Arredonda cada desconto para o real mais próximo.
5. Aplica frete:
   - `pickup`: R$ 0;
   - `delivery` com total pós-desconto ≥ R$ 199: R$ 0;
   - caso contrário: R$ 9,90.
6. Calcula cashback de 5% sobre o total.
7. Grava pedido e itens e decrementa o estoque em uma transação `BEGIN IMMEDIATE`.

### Resposta `201 Created`

```json
{
  "code": "MAR-XRH5RE",
  "status": "recebido",
  "customer_name": "Maria de Lourdes",
  "email": "maria@example.com",
  "phone": "83999990000",
  "address": "Rua das Trincheiras, 100 · Apto 12 · Centro · João Pessoa - PB · CEP 58000000",
  "shipping_method": "delivery",
  "notes": "Prefiro receber à tarde.",
  "subtotal_cents": 86700,
  "discount_cents": 13000,
  "shipping_cents": 0,
  "total_cents": 73700,
  "cashback_cents": 3685,
  "created_at": "2026-11-09T12:00:00+00:00",
  "items": [
    {
      "product_id": 3,
      "product_name": "Vestido Midi Terracota",
      "image": "/products/vestido-midi.svg",
      "size": "M",
      "color": "Terracota",
      "quantity": 3,
      "unit_price_cents": 28900,
      "discount_cents": 13000,
      "line_total_cents": 73700
    }
  ],
  "promo_ends_at": "2026-11-16T06:11:09+00:00"
}
```

### Erros de negócio

Formato:

```json
{
  "detail": "Estoque insuficiente para Vestido Midi Terracota",
  "errors": ["Restam 3 unidades"]
}
```

| Status | Situação |
| --- | --- |
| `400` | entrega sem endereço ou regra de negócio inválida |
| `409` | produto, tamanho/cor ou estoque indisponível; estoque alterado durante a compra |
| `422` | corpo inválido segundo o Pydantic |

Exemplo de `422`:

```json
{
  "detail": "Dados inválidos",
  "errors": [
    { "field": "customer.email", "message": "value is not a valid email address" }
  ]
}
```

## Consultar pedido

```http
GET /api/orders/MAR-XRH5RE
```

Retorna o mesmo objeto de `OrderOut`. O código é normalizado para maiúsculas.
`404` quando não existe.

## Administração

```http
GET /api/admin/orders?limit=50
X-Admin-Token: maria-admin
```

- `limit`: 1 a 200; padrão 50.
- Token esperado em `MOSTRUARIO_ADMIN_TOKEN`.
- Sem token ou token incorreto: `401 { "detail": "Token de administração inválido" }`.

## Modelo de dados

### `products`

`id`, `slug`, `name`, `category`, `short_description`, `description`, `price_cents`,
`original_price_cents`, `image`, `image_alt`, `colors` (JSON), `sizes` (JSON), `stock`,
`rating`, `review_count`, `sales_week`, `badge`, `featured`, `composition`, `care`, `fit`,
`created_at`.

### `reviews`

`id`, `product_id`, `author`, `rating` (1–5), `title`, `body`, `created_at`.

### `orders`

`id`, `code`, `customer_name`, `email`, `phone`, `address`, `shipping_method`, `notes`,
`subtotal_cents`, `discount_cents`, `shipping_cents`, `total_cents`, `cashback_cents`,
`status`, `created_at`.

### `order_items`

`id`, `order_id`, `product_id`, `product_name`, `image`, `size`, `color`, `quantity`,
`unit_price_cents`, `discount_cents`, `line_total_cents`.

### `meta`

Chave-valor; atualmente guarda `promo_ends_at`.

## Exemplos com curl

```bash
curl http://127.0.0.1:8000/api/health
curl "http://127.0.0.1:8000/api/products?category=Vestidos&sort=preco_asc"
curl http://127.0.0.1:8000/api/products/vestido-midi-terracota
curl http://127.0.0.1:8000/api/orders/MAR-XRH5RE
curl -H "X-Admin-Token: maria-admin" http://127.0.0.1:8000/api/admin/orders
```

Pedido mínimo:

```bash
curl -X POST http://127.0.0.1:8000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {"name": "Maria", "email": "maria@example.com", "phone": "83999990000"},
    "shipping_method": "pickup",
    "items": [{"product_id": 1, "size": "M", "color": "Areia", "quantity": 1}]
  }'
```

## Observações

- O checkout é simulado; não existe integração de pagamento.
- O cashback é informativo e não é creditado automaticamente.
- O SQLite usa WAL e uma conexão por requisição (`check_same_thread=False`), com escrita
  transacional nos pedidos.
- Em produção, troque o token padrão, restrinja CORS e use um banco/servidor adequados.
