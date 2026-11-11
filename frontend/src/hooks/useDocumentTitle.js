import { useEffect } from "react";

const SUFFIX = "Ateliê Mariá";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SUFFIX}` : `${SUFFIX} — moda autoral em João Pessoa`;
  }, [title]);
}
