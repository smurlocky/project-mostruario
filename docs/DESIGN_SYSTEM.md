# Design system — Ateliê Mariá

O design system é implementado em CSS puro com tokens e componentes React reutilizáveis.
A página `/design-system` funciona como vitrine viva: mostra tipografia, cores, botões,
campos, avisos, preços, avaliações e switches com o código e os estados reais.

## Princípios

1. **Editorial e caloroso.** Papel, linho e terracota em vez de cinzas corporativos.
2. **Acessível por padrão.** Contraste, foco, semântica e alvos de toque são parte do
   componente, não um ajuste posterior.
3. **Explícito, não manipulador.** Componentes de persuasão (`Nudge`, `PriceTag`,
   `Rating`) expõem a técnica usada.
4. **Poucas peças, bem cuidadas.** A paleta e a escala tipográfica são pequenas de
   propósito.
5. **Versões comparáveis.** O seletor no topo mantém a escolha entre Base, Unidade II e
   Unidade III, permitindo comparar as camadas sem perder a rota atual.

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `src/styles/tokens.css` | cores, tipografia, espaçamento, raios, sombras, z-index e tema de alto contraste |
| `src/styles/global.css` | reset, base, layout, utilitários, foco, skip link e preferências |
| `src/styles/components.css` | botões, campos, cards, diálogos, toasts, nudge, preço, rating etc. |
| `src/styles/pages.css` | composições específicas de página e breakpoints |
| `src/design-system/` | componentes React reutilizáveis |

## Cores

### Tema padrão

| Token | Hex | Uso |
| --- | --- | --- |
| `--color-bg` | `#F6F1E8` | fundo geral |
| `--color-bg-deep` | `#EFE7D9` | faixas e seções alternadas |
| `--color-surface` | `#FFFDF8` | cards, header, diálogos |
| `--color-surface-2` | `#EEE6D9` | hover e superfícies secundárias |
| `--color-ink` | `#241F1B` | texto principal e botão escuro |
| `--color-ink-soft` | `#574E45` | texto secundário forte |
| `--color-muted` | `#6B6157` | texto auxiliar |
| `--color-line` | `#D9CEBF` | bordas suaves |
| `--color-accent` | `#8E3D22` | terracota de ação |
| `--color-accent-hover` | `#762F16` | hover da ação |
| `--color-accent-soft` | `#F0DCCF` | fundos de destaque |
| `--color-success` | `#2F6042` | confirmação |
| `--color-warning` | `#7A4A00` | aviso |
| `--color-danger` | `#8A1F1F` | erro |
| `--color-info` | `#244B6B` | informação |
| `--color-focus` | `#1B57C2` | anel de foco |

Os pares principais foram escolhidos para atender **WCAG AA** (≥ 4,5:1 para texto normal).
O tema de alto contraste redefine os mesmos tokens em `[data-contrast="high"]`, incluindo
remoção de sombras e escurecimento de bordas.

### Estados semânticos

Cada cor semântica tem uma variante `*-soft` para fundo e usa texto escuro:

```css
.alert--danger {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}
```

## Tipografia

- **Display:** Fraunces, com fallback para Iowan Old Style, Palatino e Georgia.
- **Texto/UI:** Inter, com fallback para system-ui.
- Escala: `--text-2xs` (0.6875rem) até `--text-5xl` (clamp de 3rem a 5rem).
- Entrelinhas: `1.08` para títulos, `1.28` para textos curtos e `1.6` para corpo.
- Títulos usam `font-weight` 500/600; o corpo usa 400.

A escala raiz é alterada pelas preferências de acessibilidade (100%, 112,5%, 125% e 150%),
e todos os tamanhos em `rem` acompanham.

## Espaçamento, raios e sombras

- Espaçamento em múltiplos de 4 px: `--space-1` (0,25rem) a `--space-24` (6rem).
- Raios: 2, 6, 12, 20 e 28 px, mais `--radius-pill`.
- Sombras discretas em quatro níveis; removidas no alto contraste.
- Container máximo: 1200 px.
- Altura de referência do header: 76 px.

## Componentes

Todos são exportados por `src/design-system/index.js`.

### Button

```jsx
<Button>Adicionar ao carrinho</Button>
<Button variant="secondary" size="sm">Ver categoria</Button>
<Button as={Link} to="/produtos" variant="ghost">Ver tudo</Button>
<Button loading>Enviando…</Button>
```

- Variantes: `primary` (padrão), `secondary`, `ghost`, `danger`.
- Tamanhos: `sm`, `md` (padrão), `lg`.
- `block` ocupa a largura disponível; `loading` desabilita e anuncia `aria-busy`.
- Polimórfico via `as` (link, `a`, etc.).

### Field

```jsx
<Field id="email" label="E-mail" required hint="Usamos apenas para confirmar o pedido." error={erro}>
  {({ describedBy, invalid }) => (
    <input
      id="email"
      className="input"
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
    />
  )}
</Field>
```

Renderiza `<label>`, dica, erro e associa automaticamente `aria-describedby` e o estado
inválido. O asterisco visual é complementado por “(obrigatório)” para leitores de tela.

### Alert

```jsx
<Alert tone="danger" title="O mostruário não carregou">…</Alert>
```

Tons: `info`, `success`, `warning`, `danger`. Usa `role="alert"` apenas no tom de perigo;
os demais usam `role="status"`.

### Dialog

```jsx
<Dialog open={aberto} onClose={fechar} title="Seu carrinho" side="right">
  …
</Dialog>
```

- Portal para `document.body`.
- `role="dialog"`, `aria-modal="true"` e título associado.
- Prende o foco, fecha com `Esc`, restaura o foco anterior e bloqueia o scroll do body.
- `side`: `center` (padrão), `right` (drawer do carrinho) ou `left` (menu mobile).

### Badge

Tons: `neutral`, `accent`, `sale`, `outline`, `success`. Usado para estoque disponível,
“Mais vendida”, percentual de desconto e “Novo”.

### PriceTag

```jsx
<PriceTag price={28900} original={34900} size="lg" />
```

Mostra preço atual, preço anterior riscado e economia em reais/percentual. Todo valor
monetário vem em centavos e é formatado com `Intl.NumberFormat("pt-BR")`.

### Rating

Mostra estrelas decorativas (`aria-hidden`) e um texto acessível com nota, total de
avaliações e “de 5 estrelas”. Nunca depende apenas de cor/ícone.

### QuantityStepper

Controle de quantidade com rótulo acessível, limites mínimo/máximo, botões de 44 px e
anúncio do valor atual.

### Switch

Interruptor estilizado com `role="switch"` nativo via `input[type=checkbox]`, rótulo
associado e estado visível. Usado nas preferências de acessibilidade.

### Nudge

```jsx
<Nudge>
  O selo “mais escolhido” usa dados de pedidos e funciona como prova social.
</Nudge>
```

Só aparece quando o modo transparência está ativo e a versão selecionada inclui a unidade
do card. Explica a técnica de persuasão ao lado do elemento que a usa.

### ProgressBar, Skeleton e ProductGridSkeleton

- `ProgressBar`: progresso determinado com valor acessível.
- `Skeleton`: placeholder com `aria-hidden`; o contêiner que carrega recebe `aria-busy`.

## Layout e responsividade

- Header sticky com promo bar, navegação principal, botão de acessibilidade, carrinho e
  menu mobile.
- Breakpoints em `1100px`, `960px`, `820px` e `620px`.
- Grades de produto com `auto-fill`/`minmax`; a home usa 4 colunas em desktop e 2 em
  celular.
- O menu mobile vira um drawer à esquerda; o carrinho é um drawer à direita.
- Alvos de toque têm no mínimo 44 × 44 px nos controles principais.

## Convenções de CSS

- Tokens em `:root`; nenhum valor mágico de cor fora de `tokens.css`.
- Classes em BEM simplificado (`product-card__title`, `dialog--drawer`).
- Estados de foco usam `:focus-visible` com anel de 3 px e offset.
- `prefers-reduced-motion` e `[data-motion="reduced"]` reduzem animações e transições.
- Alto contraste ajusta tokens, não cria uma folha de estilo paralela.

## Acessibilidade dos componentes

Checklist aplicado a todos:

- Nome acessível que contém o texto visível (WCAG 2.5.3).
- Estados (`hover`, `focus`, `disabled`, `invalid`, `checked`) visíveis e anunciados.
- Nada essencial depende de cor, som ou posição.
- Conteúdo dinâmico relevante em `aria-live` ou `role="status"`.
- Diálogos com foco preso e retorno de foco.

## Como estender

1. Adicione ou reutilize um token em `tokens.css`.
2. Crie o componente em `src/design-system/` e exporte em `index.js`.
3. Documente o uso e os estados na página `/design-system`.
4. Verifique o contraste e navegue só com teclado.
5. Rode `npm run build` e a auditoria de acessibilidade.
