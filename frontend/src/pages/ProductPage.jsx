import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Alert,
  Button,
  Nudge,
  PriceTag,
  QuantityStepper,
  Rating,
  Skeleton,
} from "../design-system";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Icon } from "../components/Icon";
import { ProductGrid } from "../components/ProductGrid";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";
import { useResource } from "../hooks/useResource";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { countdownLabel, useCountdown } from "../hooks/useCountdown";
import { api } from "../lib/api";
import {
  discountPercent,
  formatBRL,
  formatDate,
  formatRating,
  installmentText,
  plural,
} from "../lib/format";
import { buildComboExample } from "../lib/pricing";

function popularSize(sizes) {
  if (sizes.includes("M")) return "M";
  if (sizes.includes("38")) return "38";
  return sizes[Math.floor(sizes.length / 2)];
}

export function ProductPage() {
  const { slug } = useParams();
  const productResource = useResource((signal) => api.product(slug, signal), [slug]);
  const product = productResource.data;

  useDocumentTitle(product ? product.name : "Peça");

  const { addItem } = useCart();
  const store = useStore();
  const { hasUnit2, hasUnit3 } = usePrototypeVersion();
  const promo = useCountdown(store.promo_ends_at);

  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [colorError, setColorError] = useState("");
  const [sizeError, setSizeError] = useState("");
  const colorGroupRef = useRef(null);
  const sizeGroupRef = useRef(null);

  useEffect(() => {
    if (!product) return;
    setColor(hasUnit2 ? product.colors[0]?.name || "" : "");
    setSize("");
    setQuantity(1);
    setColorError("");
    setSizeError("");
  }, [product?.slug, hasUnit2]);

  const related = useResource(
    (signal) => {
      if (!product) return Promise.resolve([]);
      return api
        .products({ category: product.category, limit: 5 }, signal)
        .then((list) => list.filter((item) => item.slug !== product.slug).slice(0, 4));
    },
    [product?.slug, product?.category],
  );

  if (productResource.loading) {
    return (
      <div className="container product-detail" aria-busy="true">
        <Skeleton style={{ aspectRatio: "4 / 5", borderRadius: "var(--radius-lg)" }} />
        <div className="product-info">
          <Skeleton style={{ height: 20, width: "40%" }} />
          <Skeleton style={{ height: 48, width: "80%" }} />
          <Skeleton style={{ height: 20 }} />
          <Skeleton style={{ height: 20, width: "70%" }} />
          <Skeleton style={{ height: 64 }} />
          <Skeleton style={{ height: 140 }} />
        </div>
      </div>
    );
  }

  if (productResource.error) {
    const notFound = productResource.error.status === 404;
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: "var(--space-16)" }}>
          <Icon name={notFound ? "search" : "info"} className="icon" />
          <h1>{notFound ? "Essa peça não está mais no mostruário" : "Não foi possível carregar a peça"}</h1>
          <p className="muted">
            {notFound
              ? "Ela pode ter esgotado ou saído da coleção. Veja as outras peças disponíveis."
              : productResource.error.message}
          </p>
          {notFound ? (
            <Button as={Link} to="/produtos">
              Ver a coleção
            </Button>
          ) : (
            <Button variant="secondary" onClick={productResource.reload}>
              Tentar de novo
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (!product) return null;

  const percent = discountPercent(product.price_cents, product.original_price_cents);
  const sizeHint = popularSize(product.sizes);
  const comboExample = buildComboExample(
    product.price_cents,
    store.combo_tiers,
    store.max_combo_discount_cents,
  );
  const lowStock = product.stock > 0 && product.stock <= 5;
  const soldOut = product.stock === 0;
  const stockBadge = product.badge === "Últimas unidades"
    ? (lowStock ? (hasUnit3 ? `Restam ${product.stock}` : `Estoque: ${product.stock}`) : null)
    : product.badge;

  function handleAddToCart() {
    if (!color) {
      setColorError("Escolha uma cor para adicionar ao carrinho.");
      window.setTimeout(() => {
        colorGroupRef.current?.querySelector("input")?.focus();
      }, 0);
      return;
    }

    if (!size) {
      setSizeError("Escolha um tamanho para adicionar ao carrinho.");
      window.setTimeout(() => {
        sizeGroupRef.current?.querySelector("input")?.focus();
      }, 0);
      return;
    }

    setSizeError("");
    addItem(product, { size, color, quantity });
  }

  return (
    <>
      <div className="container" style={{ paddingTop: "var(--space-5)" }}>
        <Breadcrumbs
          items={[
            { label: "Início", to: "/" },
            { label: "Coleção", to: "/produtos" },
            { label: product.category, to: `/produtos?categoria=${encodeURIComponent(product.category)}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container product-detail">
        <div className="product-gallery">
          <div className="product-gallery__frame">
            <img
              className="product-gallery__image"
              src={product.image}
              alt={product.image_alt}
              width="800"
              height="1000"
              fetchPriority="high"
            />
            <div className="product-gallery__badges">
              {hasUnit2 && percent > 0 ? (
                <span className="badge badge--sale">-{percent}%</span>
              ) : null}
              {hasUnit2 && stockBadge ? (
                <span className="badge badge--accent">{stockBadge}</span>
              ) : null}
              {soldOut ? <span className="badge badge--outline">Esgotada</span> : null}
            </div>
          </div>
          <p className="product-gallery__caption">
            <Icon name="scissors" className="icon icon--sm" />
            Ilustração técnica da peça. As fotos reais estão disponíveis no ateliê.
          </p>
        </div>

        <div className="product-info">
          <div className="stack-sm">
            <span className="eyebrow">{product.category}</span>
            <h1 className="product-title">{product.name}</h1>
            {hasUnit2 ? (
              <div className="product-meta">
                <a href="#avaliacoes" className="rating">
                  <span className="visually-hidden">Ir para as avaliações: </span>
                  <Rating value={product.rating} count={product.review_count} />
                </a>
                <span className="muted" style={{ fontSize: "var(--text-xs)" }}>
                  {plural(product.sales_week, "compra recente", "compras recentes")} nesta semana
                </span>
              </div>
            ) : null}
          </div>

          <p className="product-summary">{product.short_description}</p>

          <div className="product-price-block">
            <PriceTag
              price={product.price_cents}
              original={hasUnit2 ? product.original_price_cents : null}
              size="lg"
            />
            <p className="price__installments">{installmentText(product.price_cents)}</p>
            {hasUnit2 ? <p className="field__hint">
              Você ganha <strong>{formatBRL(Math.round(product.price_cents * 0.05))}</strong> de
              crédito na próxima compra.
            </p> : null}
            <Nudge>
              O preço riscado é o valor praticado antes desta campanha, não um valor inflado
              (efeito ancoragem). A economia em reais aparece junto do percentual
              (enquadramento e contabilidade mental).
            </Nudge>
            {hasUnit2 && promo && !promo.expired ? (
              <p className="stock-note">
                <span className="stock-note__dot" aria-hidden="true" />
                Promoção de lançamento termina em {countdownLabel(promo)}.
              </p>
            ) : null}
          </div>

          <fieldset className="option-group" ref={colorGroupRef}>
            <legend className="option-label">
              Cor
              <span className="option-label__value">{color || "Selecione"}</span>
            </legend>
            <div className="swatches">
              {product.colors.map((option, index) => (
                <label className="swatch" key={option.name}>
                  <input
                    type="radio"
                    name="cor"
                    value={option.name}
                    checked={color === option.name}
                    onChange={() => {
                      setColor(option.name);
                      setColorError("");
                    }}
                    aria-invalid={colorError ? "true" : undefined}
                    aria-describedby={colorError ? "color-error" : undefined}
                  />
                  <span
                    className="swatch__color"
                    style={{ background: option.hex }}
                    aria-hidden="true"
                  />
                  <span>{option.name}</span>
                  {index === 0 ? <span className="visually-hidden">(opção inicial)</span> : null}
                </label>
              ))}
            </div>
            {colorError ? (
              <p className="field__error" id="color-error" role="alert">
                <Icon name="info" className="icon icon--sm" />
                {colorError}
              </p>
            ) : null}
            {hasUnit2 ? <Nudge>
              A primeira cor vem pré-selecionada por conveniência (efeito padrão). Troque
              livremente — todas têm o mesmo preço.
            </Nudge> : null}
          </fieldset>

          <fieldset className="option-group" ref={sizeGroupRef}>
            <legend className="option-label">
              Tamanho
              <span className="option-label__value">
                {size ? `Selecionado: ${size}` : "Selecione"}
              </span>
            </legend>
            <div className="size-grid">
              {product.sizes.map((option) => (
                <label className="size-option" key={option}>
                  <input
                    type="radio"
                    name="tamanho"
                    value={option}
                    checked={size === option}
                    onChange={() => {
                      setSize(option);
                      setSizeError("");
                    }}
                    aria-describedby={sizeError ? "size-error" : undefined}
                  />
                  <span>{option}</span>
                  {hasUnit2 && option === sizeHint ? (
                    <span className="size-option__hint">Mais escolhido</span>
                  ) : null}
                </label>
              ))}
            </div>
            {sizeError ? (
              <p className="field__error" id="size-error" role="alert">
                <Icon name="info" className="icon icon--sm" />
                {sizeError}
              </p>
            ) : (
              <p className="size-help">
                <Icon name="ruler" className="icon icon--sm" />
                {hasUnit3
                  ? "Confira “Caimento e medidas” abaixo. O tamanho mais escolhido é um dado de pedidos, não uma recomendação do que veste melhor em você."
                  : "Em dúvida? Confira o caimento e as medidas abaixo ou fale com a gente."}
              </p>
            )}
            {hasUnit2 ? <Nudge minVersion={hasUnit3 ? "unit3" : "unit2"}>
              {hasUnit3
                ? "O selo “mais escolhido” usa dados de pedidos e pode influenciar a escolha. Ele não indica o tamanho ideal para cada pessoa; confira o caimento e escolha livremente."
                : "O selo “mais escolhido” usa dados de pedidos e funciona como prova social. Ele não limita sua escolha."}
            </Nudge> : null}
          </fieldset>

          <div className="stack-sm">
            <span className="option-label">
              Quantidade
              <span className="option-label__value">máx. {product.stock}</span>
            </span>
            <div className="purchase-row">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={Math.max(1, product.stock)}
                disabled={soldOut}
                label="Quantidade desta peça"
              />
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={soldOut}
                aria-describedby={soldOut ? "estoque-esgotado" : undefined}
              >
                <Icon name="bag" className="icon icon--sm" />
                {soldOut ? "Peça esgotada" : "Adicionar ao carrinho"}
              </Button>
            </div>
            {hasUnit3 ? <p className="field__hint">
              Quer aproveitar os descontos do combo? Combine esta peça com modelos diferentes logo abaixo.
            </p> : null}
            {hasUnit3 ? <Nudge minVersion="unit3">
              O combo considera peças diferentes: veja uma composição concreta e o desconto progressivo
              antes de decidir. A quantidade desta peça pode ser ajustada aqui ou no carrinho.
            </Nudge> : null}
            {soldOut ? (
              <p className="stock-note" id="estoque-esgotado">
                <span className="stock-note__dot" aria-hidden="true" />
                Sem estoque no momento. Fale com a gente para avisarmos quando voltar.
              </p>
            ) : (
              <p className={`stock-note ${lowStock ? "" : "stock-note--ok"}`}>
                <span className="stock-note__dot" aria-hidden="true" />
                {lowStock
                  ? hasUnit3
                    ? `Restam ${product.stock} unidades disponíveis no ateliê.`
                    : hasUnit2
                      ? `Restam apenas ${product.stock} unidades no ateliê.`
                      : `Disponível no ateliê: ${product.stock} unidades.`
                  : `Em estoque: ${product.stock} unidades.`}
              </p>
            )}
            {hasUnit2 ? <Nudge minVersion={hasUnit3 ? "unit3" : "unit2"}>
              {hasUnit3
                ? "A disponibilidade é limitada ao estoque real do ateliê, atualizado a cada pedido. O destaque ajuda a perceber quando uma peça pode se esgotar."
                : "A informação de estoque é a mesma do ateliê e é atualizada a cada pedido (escassez honesta, sem contador falso)."}
            </Nudge> : null}
          </div>

          {hasUnit2 ? <section className="bundle-panel" aria-labelledby="kits-produto">
            <div className="bundle-panel__head">
              <h2 className="bundle-panel__title" id="kits-produto">
                Desconto por peças diferentes
              </h2>
              <span className="bundle-panel__hint">Vale para peças diferentes no carrinho</span>
            </div>
            <div className="bundle-table">
              {comboExample.map((bundle) => (
                <div
                  key={bundle.id}
                  className={`bundle-row ${bundle.highlight ? "bundle-row--highlight" : ""}`}
                >
                  <span className="bundle-row__badge" aria-hidden="true">
                    {bundle.pieces}
                  </span>
                  <span>
                    <span className="bundle-row__label">{bundle.label}</span>
                    <span className="bundle-row__note">
                      {formatBRL(bundle.per_piece_cents)} por peça
                      {bundle.savings_cents > 0
                        ? ` · economize ${formatBRL(bundle.savings_cents)}`
                        : ""}
                    </span>
                  </span>
                  <span className="bundle-row__price">
                    {formatBRL(bundle.price_cents)}
                    {bundle.highlight ? <small>melhor valor</small> : null}
                  </span>
                </div>
              ))}
            </div>
            <p className="field__hint">
              Exemplo ilustrativo com peças de valor igual ao desta peça. O desconto real é
              calculado no carrinho sobre o subtotal das peças diferentes.
            </p>
            <Nudge>
              O combo de 2 peças diferentes tem desconto de apenas 3% de propósito; ele
              serve de comparação para o de 3 peças diferentes, com 15% (efeito chamariz).
              O avulso continua disponível pelo preço cheio.
            </Nudge>
          </section> : null}

          <div className="product-extras">
            <div className="accordion">
              <details className="accordion__item">
                <summary className="accordion__summary">
                  Composição e cuidados
                  <Icon name="plus" className="icon icon--sm" />
                </summary>
                <div className="accordion__content">
                  <p><strong>Composição:</strong> {product.composition || "Consulte a etiqueta da peça."}</p>
                  <p style={{ marginTop: "var(--space-2)" }}>
                    <strong>Cuidados:</strong> {product.care || "Siga as instruções da etiqueta."}
                  </p>
                </div>
              </details>
              <details className="accordion__item">
                <summary className="accordion__summary">
                  Caimento e medidas
                  <Icon name="plus" className="icon icon--sm" />
                </summary>
                <div className="accordion__content">
                  <p>{product.fit || "Consulte a modelagem na ficha do produto."}</p>
                  <p style={{ marginTop: "var(--space-2)" }}>
                    Precisa de medidas exatas? Fale com o ateliê pelo e-mail
                    oi@ateliemaria.com.br.
                  </p>
                </div>
              </details>
              <details className="accordion__item">
                <summary className="accordion__summary">
                  Entrega, retirada e trocas
                  <Icon name="plus" className="icon icon--sm" />
                </summary>
                <div className="accordion__content">
                  <p>
                    Entrega em João Pessoa em até 2 dias úteis. Frete grátis em compras
                    acima de R$ 199. Retirada gratuita no ateliê, de terça a sábado.
                  </p>
                  <p style={{ marginTop: "var(--space-2)" }}>
                    Trocas em até 7 dias corridos, com a peça sem uso e a etiqueta.
                  </p>
                </div>
              </details>
            </div>

            <div className="product-guarantees">
              <div className="product-guarantee">
                <strong><Icon name="truck" className="icon icon--sm" /> Frete grátis</strong>
                <span>Acima de R$ 199 em JP</span>
              </div>
              <div className="product-guarantee">
                <strong><Icon name="refresh" className="icon icon--sm" /> Troca fácil</strong>
                <span>7 dias, direto com a gente</span>
              </div>
              <div className="product-guarantee">
                <strong><Icon name="store" className="icon icon--sm" /> Provar no ateliê</strong>
                <span>Terça a sábado, 9h às 18h</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {hasUnit2 ? <section className="container reviews" id="avaliacoes" aria-labelledby="avaliacoes-title">
        <div className="section-head">
          <div className="section-head__text">
            <span className="eyebrow">Quem já vestiu</span>
            <h2 id="avaliacoes-title">Avaliações desta peça</h2>
          </div>
        </div>

        <div className="review-summary">
          <div className="review-summary__score">
            <strong>{formatRating(product.rating)}</strong>
            <Rating value={product.rating} count={product.review_count} showCount={false} />
            <span>{plural(product.review_count, "avaliação", "avaliações")}</span>
          </div>
          <p className="muted" style={{ maxWidth: "55ch" }}>
            As avaliações abaixo são de clientes que compraram no ateliê. Não editamos o
            conteúdo dos comentários.
          </p>
        </div>

        <Nudge>
          Mostrar a média e os depoimentos é prova social: tendemos a confiar mais em
          escolhas de pessoas parecidas. Aqui, os comentários são exibidos na íntegra.
        </Nudge>

        {product.reviews.length > 0 ? (
          <div className="review-list" style={{ marginTop: "var(--space-5)" }}>
            {product.reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card__head">
                  <span className="review-card__author">{review.author}</span>
                  <Rating value={review.rating} showCount={false} />
                </div>
                {review.title ? <h3 className="review-card__title">{review.title}</h3> : null}
                <p className="review-card__body">{review.body}</p>
                <p className="review-card__date">
                  <time dateTime={review.created_at}>{formatDate(review.created_at)}</time>
                </p>
              </article>
            ))}
          </div>
        ) : (
          <Alert tone="info" title="Ainda não há avaliações desta peça">
            Se você já comprou, conte para a gente como foi a experiência.
          </Alert>
        )}
      </section> : null}

      {hasUnit2 && related.data?.length > 0 ? (
        <section className="container related" aria-labelledby="relacionados-title">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">{hasUnit3 ? "Complete seu combo" : "Combina com"}</span>
              <h2 id="relacionados-title">
                {hasUnit3
                  ? "Leve mais peças e economize"
                  : `Outras peças de ${product.category.toLowerCase()}`}
              </h2>
              {hasUnit3 ? (
                <p className="muted" style={{ maxWidth: "58ch" }}>
                  Combine peças diferentes para liberar descontos progressivos de até 15% no carrinho.
                  Você vê o valor economizado antes de finalizar.
                </p>
              ) : null}
            </div>
            <div className="section-head__actions">
              <Button as={Link} to={`/produtos?categoria=${encodeURIComponent(product.category)}`} variant="secondary" size="sm">
                Ver categoria
              </Button>
            </div>
          </div>
          <ProductGrid products={related.data} eagerCount={0} />
        </section>
      ) : null}
    </>
  );
}
