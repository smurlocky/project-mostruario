# Ateliê Mariá — mostruário digital

Protótipo funcional de uma loja/mostruário de roupas autorais de pequeno porte. O projeto
foi construído a partir do guia **WCAG 2.2 / ABNT NBR 17225** e dos baralhos de **vieses
comportamentais** das Unidades II e III, aplicando as diretrizes de forma explícita e auditável.

> **Ficção de projeto.** “Ateliê Mariá”, o endereço, telefone, e-mail, avaliações e
> depoimentos são fictícios. O checkout é uma simulação: nenhum pagamento é cobrado.

## O que o projeto demonstra

- Catálogo, busca, filtros, página de produto, carrinho persistido, checkout validado e
  comprovante de pedido.
- Reforço contextual de combo no carrinho: ao ter 1 ou 2 peças diferentes, a interface
  mostra o próximo desconto e sugere adicionar outra peça diferente.
- Regras reais de negócio no servidor: estoque, combos progressivos, frete e cashback.
- Design system próprio em CSS, documentado em [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).
- Acessibilidade WCAG 2.2 AA com auditoria automatizada sem violações nas páginas
  principais — detalhes em [`docs/ACESSIBILIDADE_E_VIESES.md`](docs/ACESSIBILIDADE_E_VIESES.md).
- Vieses comportamentais aplicados com transparência e um “modo transparência” que
  explica cada técnica na própria interface.
- Seletor persistente entre a versão base, Unidade II e Unidade III (acumulada), para
  comparar as camadas comportamentais durante a demonstração.
- API documentada em [`docs/API.md`](docs/API.md) e disponível em Swagger.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, CSS puro |
| Backend | Python 3.10+, FastAPI, Pydantic 2, SQLite (stdlib) |
| Testes | pytest + httpx |
| Tipografia | Fraunces (títulos) e Inter (texto), via Google Fonts |

Sem bibliotecas de UI, sem ORM e sem dependência de banco externo.

## Estrutura

```text
.
├── backend/
│   ├── app/
│   │   ├── api.py          # rotas HTTP
│   │   ├── db.py           # conexão, schema, seed, código do pedido
│   │   ├── main.py         # app FastAPI, CORS, SPA estática
│   │   ├── models.py       # contratos Pydantic
│   │   ├── repository.py   # consultas e regras de negócio
│   │   └── seed_data.py    # 10 produtos e avaliações
│   └── tests/              # testes de API
├── docs/                   # design system, acessibilidade/vieses, API
├── frontend/
│   ├── public/
│   │   ├── products/       # ilustrações SVG das peças
│   │   └── favicon.svg
│   └── src/
│       ├── components/     # layout e blocos de loja
│       ├── context/        # carrinho, preferências, loja, toasts
│       ├── design-system/  # componentes reutilizáveis
│       ├── hooks/
│       ├── lib/            # API, formatação e preços
│       ├── pages/
│       └── styles/         # tokens, global, componentes e páginas
└── Guia WCAG _ Guia de consulta rápida.pdf
```

## Como rodar

### Pré-requisitos

- Python 3.10+ e [uv](https://docs.astral.sh/uv/)
- Node.js 20+ e npm

> **Nota deste ambiente:** não há Node global instalado. O runtime portátil usado no
> desenvolvimento fica em `/tmp/opencode/node/bin`. Antes dos comandos de frontend:
> `export PATH=/tmp/opencode/node/bin:$PATH`.

### Backend

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload
```

- API: <http://127.0.0.1:8000/api/health>
- Swagger: <http://127.0.0.1:8000/docs>
- O banco `backend/data/mostruario.db` é criado e populado no primeiro start.

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse <http://127.0.0.1:5173>. O Vite faz proxy de `/api` para `127.0.0.1:8000`.

### Build de produção

```bash
cd frontend
npm run build
```

Com `frontend/dist` presente, o próprio FastAPI serve a SPA e os assets:

```bash
cd backend
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Acesse <http://127.0.0.1:8000>.

### Resetar os dados

```bash
cd backend
rm -f data/mostruario.db data/mostruario.db-wal data/mostruario.db-shm
uv run uvicorn app.main:app --reload
```

O seed é recriado, incluindo a data de término da promoção (7 dias após o primeiro start).

## Configuração

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `MOSTRUARIO_DB` | `backend/data/mostruario.db` | Caminho do banco SQLite |
| `MOSTRUARIO_ADMIN_TOKEN` | `maria-admin` | Token do header `X-Admin-Token` para `/api/admin/orders` |
| `MOSTRUARIO_CORS_ORIGINS` | `localhost/127.0.0.1:5173 e :4173` | Origens permitidas, separadas por vírgula |
| `MOSTRUARIO_FRONTEND_DIST` | `frontend/dist` | Pasta da SPA compilada servida pelo FastAPI |
| `VITE_API_URL` | vazio (mesma origem) | URL base alternativa da API no frontend |

## Regras de negócio

- **Desconto por peças diferentes:** 2 peças diferentes = 3%; 3 peças diferentes ou
  mais = 15%, limitado a R$ 150. O desconto incide sobre o subtotal e é calculado no
  servidor, arredondado para o real mais próximo.
- **Combos:** 1 peça (preço cheio), 2 peças diferentes (3%, opção chamariz) e 3 peças
  diferentes ou mais (15%, destacado).
- **Frete:** grátis acima de R$ 199 após descontos; abaixo disso, R$ 9,90 para entrega.
  Retirada no ateliê é sempre grátis.
- **Cashback:** 5% do total do pedido é informado como crédito futuro. Não é debitado nem
  pago no protótipo.
- **Estoque:** validado e decrementado dentro de uma transação `BEGIN IMMEDIATE`; se o
  estoque mudar durante o checkout, o pedido é recusado com `409`.
- **Pedido:** recebe código no formato `MAR-XXXXXX`, status inicial `recebido`.

## Acessibilidade

- Estrutura semântica com landmarks, um `h1` por página e skip link.
- Foco visível, foco preso em diálogos, fechamento por `Esc` e retorno de foco.
- Formulários com `label`, mensagens de erro associadas e resumo de erros com foco.
- Alterações de carrinho anunciadas por `aria-live`.
- Preferências: escala de texto (100–150%), alto contraste e redução de movimento,
  persistidas em `localStorage`.
- Layout responsivo de 390 px a 1440 px, sem rolagem horizontal.
- Auditoria com axe-core (tags WCAG 2.0/2.1/2.2 A e AA) sem violações em `/`, `/produtos`,
  página de produto, `/acessibilidade`, `/design-system` e `/sobre`.

## Vieses comportamentais

| Técnica | Onde aparece | Contrapeso de transparência |
| --- | --- | --- |
| Ancoragem | preço anterior riscado | explicação de que é o preço praticado antes da campanha |
| Prova social | avaliações, “mais escolhido”, compras na semana | origem dos dados e comentários na íntegra |
| Escassez honesta | quantidade disponível sem linguagem alarmista | estoque real do ateliê, atualizado a cada pedido |
| Efeito chamariz | combo de 2 peças diferentes (3%) ao lado do combo de 3 peças diferentes (15%) | nota explicando a comparação |
| Contabilidade mental | cashback de 5% | valor em reais e aviso de que é crédito futuro |
| Efeito padrão | primeira cor pré-selecionada | aviso e troca livre |
| Mera exposição | destaque e ordenação “mais relevantes” | critérios e opção de reordenar |
| Enquadramento | “economize R$ X” | percentual e valor absoluto juntos |
| Viés do presente | contagem regressiva da promoção | data final real, sem reinício artificial |

O **modo transparência** (no rodapé ou em Acessibilidade) exibe um bloco explicativo ao
lado de cada técnica. A implementação está detalhada em
[`docs/ACESSIBILIDADE_E_VIESES.md`](docs/ACESSIBILIDADE_E_VIESES.md).

## Testes

```bash
cd backend
uv run pytest -q
```

Cobertura atual: catálogo, busca, filtros, detalhe, criação de pedido, descontos, frete,
cashback, validação de estoque, autenticação admin e consulta de pedido.

Para o frontend, o build é a verificação principal:

```bash
cd frontend
npm run build
```

## Limitações do protótipo

- Sem autenticação de clientes, painel administrativo visual ou integração de pagamento.
- Sem upload de fotos reais: as imagens são ilustrações SVG autorais.
- O cashback é informativo; não há carteira ou saldo.
- A promoção é recriada a cada banco novo (7 dias a partir do seed).
- Não substitui testes com pessoas reais, leitores de tela e validação jurídica/LGPD.

## Documentação

- [Design system](docs/DESIGN_SYSTEM.md)
- [Acessibilidade e vieses](docs/ACESSIBILIDADE_E_VIESES.md)
- [API](docs/API.md)
- [Guia de apresentação](docs/GUIA_DE_APRESENTACAO.md)
