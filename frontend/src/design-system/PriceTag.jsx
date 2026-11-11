import { classNames, discountPercent, formatBRL } from "../lib/format";

export function PriceTag({ price, original, size = "md", showSavings = true, className = "" }) {
  const hasDiscount = Number(original) > Number(price);
  const savings = hasDiscount ? Number(original) - Number(price) : 0;
  const percent = hasDiscount ? discountPercent(price, original) : 0;

  return (
    <span className={classNames("price", size === "lg" && "price--lg", className)}>
      <span className="visually-hidden">Preço atual: </span>
      <span className="price__current">{formatBRL(price)}</span>

      {hasDiscount ? (
        <>
          <span className="visually-hidden">Preço anterior: </span>
          <s className="price__original">{formatBRL(original)}</s>
          {showSavings ? (
            <span className="price__savings">
              <span className="visually-hidden">Economia de </span>
              {formatBRL(savings)} ({percent}% off)
            </span>
          ) : null}
        </>
      ) : null}
    </span>
  );
}
