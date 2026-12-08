import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { useStore } from "../context/StoreContext";
import { countdownLabel, useCountdown } from "../hooks/useCountdown";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";

const STORAGE_KEY = "maria:promo-dismissed";

export function PromoBar() {
  const store = useStore();
  const { hasUnit2 } = usePrototypeVersion();
  const remaining = useCountdown(store.promo_ends_at);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (!hasUnit2 || dismissed || !remaining || remaining.expired) return null;

  function dismiss() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* sem armazenamento de sessão */
    }
  }

  return (
    <div className="announcement">
      <div className="container announcement__inner">
        <span>
          <strong>Semana de lançamento:</strong> até 15% off em combos · termina em{" "}
          {countdownLabel(remaining)}
        </span>
        <Link className="announcement__link" to="/produtos">
          Ver peças
        </Link>
        <button
          type="button"
          className="icon-button"
          onClick={dismiss}
          aria-label="Fechar aviso de promoção"
          style={{ minWidth: 32, minHeight: 32, color: "inherit" }}
        >
          <Icon name="close" className="icon icon--sm" />
        </button>
      </div>
    </div>
  );
}
