import { Link } from "react-router-dom";
import { Badge, PriceTag, Rating } from "../design-system";
import { discountPercent } from "../lib/format";

function badgeTone(label) {
  if (/últimas/i.test(label)) return "stock";
  if (/novo/i.test(label)) return "new";
  if (/curadoria/i.test(label)) return "accent";
  return "success";
}

export function ProductCard({ product, eager = false }) {
  const percent = discountPercent(product.price_cents, product.original_price_cents);
  const lowStock = product.stock > 0 && product.stock <= 5;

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
          {percent > 0 ? <Badge tone="sale">-{percent}%</Badge> : null}
          {product.badge ? <Badge tone={badgeTone(product.badge)}>{product.badge}</Badge> : null}
          {lowStock && !product.badge ? (
            <Badge tone="stock">Últimas {product.stock}</Badge>
          ) : null}
          {product.stock === 0 ? <Badge tone="outline">Esgotada</Badge> : null}
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title">
          <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
        </h3>
        <Rating value={product.rating} count={product.review_count} />
        <div className="product-card__footer">
          <PriceTag
            price={product.price_cents}
            original={product.original_price_cents}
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
