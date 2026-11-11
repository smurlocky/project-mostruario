import { Icon } from "../components/Icon";
import { formatRating } from "../lib/format";

export function Rating({ value, count, className = "", showCount = true }) {
  const rounded = Math.round(Number(value) || 0);
  const stars = [1, 2, 3, 4, 5];

  return (
    <span className={`rating ${className}`.trim()}>
      <span className="rating__stars" aria-hidden="true">
        {stars.map((star) => (
          <Icon
            key={star}
            name="star"
            className={`icon icon--sm ${star > rounded ? "icon--empty" : ""}`.trim()}
          />
        ))}
      </span>
      <span className="rating__text">
        <span className="visually-hidden">Nota </span>
        <span className="rating__value">{formatRating(value)}</span>
        <span className="visually-hidden"> de 5 estrelas</span>
        {showCount && Number.isFinite(count) ? (
          <>
            <span aria-hidden="true" className="rating__count"> ({count})</span>
            <span className="visually-hidden">, {count} avaliações</span>
          </>
        ) : null}
      </span>
    </span>
  );
}
