import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import {
  CASHBACK_PERCENT,
  COMBO_TIERS,
  FLAT_SHIPPING_CENTS,
  FREE_SHIPPING_THRESHOLD_CENTS,
  MAX_COMBO_DISCOUNT_CENTS,
} from "../lib/pricing";

const FALLBACK = {
  name: "Ateliê Mariá",
  city: "João Pessoa, PB",
  free_shipping_threshold_cents: FREE_SHIPPING_THRESHOLD_CENTS,
  flat_shipping_cents: FLAT_SHIPPING_CENTS,
  cashback_percent: CASHBACK_PERCENT,
  promo_ends_at: null,
  bundle_rules:
    "2 peças diferentes: 3% de desconto. 3 peças diferentes ou mais: 15% de desconto, limitado a R$ 150. Frete grátis acima de R$ 199.",
  combo_tiers: COMBO_TIERS,
  max_combo_discount_cents: MAX_COMBO_DISCOUNT_CENTS,
};

const StoreContext = createContext(FALLBACK);

export function StoreProvider({ children }) {
  const [store, setStore] = useState(FALLBACK);

  useEffect(() => {
    let active = true;
    api
      .store()
      .then((data) => {
        if (active && data) setStore({ ...FALLBACK, ...data });
      })
      .catch(() => {
        /* mantemos a configuração local quando a API não responde */
      });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => store, [store]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
