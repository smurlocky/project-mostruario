import { formatBRL } from "../lib/format";

export function ProgressBar({ value, max, freeShippingThresholdCents }) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 100;

  return (
    <>
      <div
        className="progress"
        role="progressbar"
        aria-label="Progresso para o frete grátis"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(value, max)}
        aria-valuetext={`${formatBRL(value)} de ${formatBRL(max)}`}
      >
        <span className="progress__bar" style={{ "--progress": `${percent}%` }} />
      </div>
      <span className="visually-hidden">
        Meta de frete grátis: {formatBRL(freeShippingThresholdCents ?? max)}.
      </span>
    </>
  );
}
