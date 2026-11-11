import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = "Quantidade",
  disabled = false,
}) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  function clamp(next) {
    return Math.max(min, Math.min(max, next));
  }

  function commit(raw) {
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    const next = clamp(parsed);
    setDraft(String(next));
    onChange(next);
  }

  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="stepper__button"
        onClick={() => onChange(clamp(value - 1))}
        disabled={disabled || value <= min}
        aria-label="Diminuir quantidade"
      >
        <Icon name="minus" className="icon icon--sm" />
      </button>
      <input
        type="number"
        className="stepper__input"
        value={draft}
        min={min}
        max={max}
        inputMode="numeric"
        aria-label={label}
        disabled={disabled}
        onChange={(event) => {
          setDraft(event.target.value);
          const parsed = Number.parseInt(event.target.value, 10);
          if (!Number.isNaN(parsed) && parsed >= min && parsed <= max) {
            onChange(parsed);
          }
        }}
        onBlur={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit(event.currentTarget.value);
          }
        }}
      />
      <button
        type="button"
        className="stepper__button"
        onClick={() => onChange(clamp(value + 1))}
        disabled={disabled || value >= max}
        aria-label="Aumentar quantidade"
      >
        <Icon name="plus" className="icon icon--sm" />
      </button>
    </div>
  );
}
