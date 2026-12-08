import { createContext, useCallback, useContext, useMemo, useState } from "react";

const STORAGE_KEY = "maria:prototype-version";
const DEFAULT_VERSION = "unit3";
const VALID_VERSIONS = new Set(["base", "unit2", "unit3"]);

const PrototypeVersionContext = createContext(null);

function loadVersion() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_VERSIONS.has(saved) ? saved : DEFAULT_VERSION;
  } catch {
    return DEFAULT_VERSION;
  }
}

export function PrototypeVersionProvider({ children }) {
  const [version, setVersionState] = useState(loadVersion);

  const setVersion = useCallback((nextVersion) => {
    if (!VALID_VERSIONS.has(nextVersion)) return;
    setVersionState(nextVersion);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextVersion);
    } catch {
      // A troca de versão continua funcionando durante esta visita.
    }
  }, []);

  const value = useMemo(
    () => ({
      version,
      setVersion,
      hasUnit2: version === "unit2" || version === "unit3",
      hasUnit3: version === "unit3",
    }),
    [version, setVersion],
  );

  return (
    <PrototypeVersionContext.Provider value={value}>
      {children}
    </PrototypeVersionContext.Provider>
  );
}

export function usePrototypeVersion() {
  const context = useContext(PrototypeVersionContext);
  if (!context) {
    throw new Error("usePrototypeVersion deve ser usado dentro de PrototypeVersionProvider");
  }
  return context;
}
