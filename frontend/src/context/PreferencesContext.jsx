import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "maria:preferences";

const DEFAULTS = {
  textScale: 1,
  highContrast: false,
  reduceMotion: false,
  transparency: false,
};

const PreferencesContext = createContext(null);

function loadPreferences() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULTS;
    const parsed = JSON.parse(stored);
    return {
      ...DEFAULTS,
      ...parsed,
      textScale: [1, 1.125, 1.25, 1.5].includes(parsed.textScale) ? parsed.textScale : 1,
    };
  } catch {
    return DEFAULTS;
  }
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(loadPreferences);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = preferences.highContrast ? "high" : "normal";
    root.dataset.motion = preferences.reduceMotion ? "reduced" : "full";
    root.style.fontSize = `${preferences.textScale * 100}%`;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      /* armazenamento indisponível: seguimos apenas em memória */
    }
  }, [preferences]);

  const setPreference = useCallback((key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  }, []);

  const resetPreferences = useCallback(() => setPreferences(DEFAULTS), []);

  const value = useMemo(
    () => ({ preferences, setPreference, resetPreferences }),
    [preferences, setPreference, resetPreferences],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences deve ser usado dentro de PreferencesProvider");
  return context;
}
