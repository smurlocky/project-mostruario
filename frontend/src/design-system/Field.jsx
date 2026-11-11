import { classNames } from "../lib/format";
import { Icon } from "../components/Icon";

export function Field({ id, label, required = false, hint, error, className = "", children }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(error);

  return (
    <div className={classNames("field", invalid && "field--invalid", className)}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? (
          <>
            <span className="field__required" aria-hidden="true"> *</span>
            <span className="visually-hidden"> (obrigatório)</span>
          </>
        ) : null}
      </label>

      {typeof children === "function"
        ? children({ describedBy, invalid, hintId, errorId })
        : children}

      {hint && !error ? (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {error ? (
        <p className="field__error" id={errorId}>
          <Icon name="info" className="icon icon--sm" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
