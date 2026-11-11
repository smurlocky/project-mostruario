import { classNames } from "../lib/format";

export function Skeleton({ className = "", style }) {
  return <div className={classNames("skeleton", className)} style={style} aria-hidden="true" />;
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="product-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton-card" key={index}>
          <Skeleton className="skeleton-card__media" />
          <Skeleton className="skeleton-card__line" />
          <Skeleton className="skeleton-card__line skeleton-card__line--short" />
        </div>
      ))}
    </div>
  );
}
