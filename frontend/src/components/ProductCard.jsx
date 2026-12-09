import { Link } from "react-router-dom";
import { Badge, PriceTag, Rating } from "../design-system";
import { discountPercent } from "../lib/format";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";

function badgeTone(label) {
  if (/últimas|estoque/i.test(label)) return "stock";
  if (/novo/i.test(label)) return "new";
  if (/curadoria/i.test(label)) return "accent";
  return "success";
}

export function ProductCard({ product, eager = false }) {
  const { hasUnit2, hasUnit3 } = usePrototypeVersion();
  const percent = discountPercent(product.price_cents, product.original_price_cents);
  const lowStock = product.stock > 0 && product.stock <= 5;
  const badgeLabel = product.badge === "Últimas unidades"
    ? (lowStock ? (hasUnit3 ? `Restam ${product.stock}` : `Estoque: ${product.stock}`) : null)
    : product.badge;

  return (
    <article className={`product-card${product.stock === 0 ? " product-card--soldout" : ""}`}>
      <div className="product-card__media">
        <img
          className="product-card__img"
          src={product.image}
          alt={product.image_alt}
          width="800"
          height="1000"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <div className="product-card__badges">
          {hasUnit2 && percent > 0 ? <Badge tone="sale">-{percent}%</Badge> : null}
          {hasUnit2 && badgeLabel ? <Badge tone={badgeTone(badgeLabel)}>{badgeLabel}</Badge> : null}
          {hasUnit2 && lowStock && !badgeLabel ? (
            <Badge tone="stock">{hasUnit3 ? `Restam ${product.stock}` : `Estoque: ${product.stock}`}</Badge>
          ) : null}
          {product.stock === 0 ? <Badge tone="outline">Esgotada</Badge> : null}
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title">
          <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
        </h3>
        {hasUnit2 ? <Rating value={product.rating} count={product.review_count} /> : null}
        <div className="product-card__footer">
          <PriceTag
            price={product.price_cents}
            original={hasUnit2 ? product.original_price_cents : null}
            showSavings={false}
          />
          <span className="product-card__cta" aria-hidden="true">
            Ver peça
          </span>
        </div>
      </div>
    </article>
  );
}
