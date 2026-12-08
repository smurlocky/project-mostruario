import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Button, Nudge, ProductGridSkeleton } from "../design-system";
import { ProductGrid } from "../components/ProductGrid";
import { Icon } from "../components/Icon";
import { useResource } from "../hooks/useResource";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { api } from "../lib/api";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";

const SORT_OPTIONS = [
  { value: "relevancia", label: "Mais relevantes" },
  { value: "novidades", label: "Novidades" },
  { value: "preco_asc", label: "Menor preço" },
  { value: "preco_desc", label: "Maior preço" },
  { value: "avaliacao", label: "Melhor avaliadas" },
];

function normalizeSort(value, hasUnit2) {
  const allowed = SORT_OPTIONS.filter((option) => hasUnit2 || option.value !== "relevancia");
  return allowed.some((option) => option.value === value)
    ? value
    : hasUnit2 ? "relevancia" : "novidades";
}

export function CatalogPage() {
  useDocumentTitle("Coleção");
  const { hasUnit2 } = usePrototypeVersion();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("categoria") || "Todos";
  const sort = normalizeSort(searchParams.get("ordenar"), hasUnit2);
  const searchParam = searchParams.get("busca") || "";
  const [searchValue, setSearchValue] = useState(searchParam);

  useEffect(() => {
    setSearchValue(searchParam);
  }, [searchParam]);

  useEffect(() => {
    const trimmed = searchValue.trim();
    if (trimmed === searchParam) return undefined;
    const timer = window.setTimeout(() => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (trimmed) next.set("busca", trimmed);
          else next.delete("busca");
          return next;
        },
        { replace: true },
      );
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchValue, searchParam, setSearchParams]);

  const categories = useResource((signal) => api.categories(signal), []);
  const products = useResource(
    (signal) =>
      api.products(
        {
          category: category === "Todos" ? undefined : category,
          search: searchParam || undefined,
          sort,
          limit: 60,
        },
        signal,
      ),
    [category, searchParam, sort],
  );

  function updateParam(key, value, defaultValue) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (!value || value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true },
    );
  }

  function clearFilters() {
    setSearchValue("");
    setSearchParams({}, { replace: true });
  }

  const categoryList = [{ name: "Todos", count: null }, ...(categories.data || [])];
  const defaultSort = hasUnit2 ? "relevancia" : "novidades";
  const hasFilters = category !== "Todos" || Boolean(searchParam) || sort !== defaultSort;

  return (
    <>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Mostruário completo</span>
          <h1>Coleção</h1>
          <p className="lead">
            Peças em pequenas tiragens para o calor de João Pessoa. Filtre por categoria,
            busque por tecido e escolha no seu tempo.
          </p>
            {hasUnit2 ? <Nudge>
            A ordenação “Mais relevantes” combina peças em destaque e as mais vistas na
            semana (mera exposição + prova social). Você pode trocar a ordem quando quiser.
            </Nudge> : null}
        </div>
      </header>

      <section className="container" aria-labelledby="catalogo-title">
        <h2 className="visually-hidden" id="catalogo-title">
          Filtros e resultados da coleção
        </h2>

        <div className="catalog-toolbar">
          <form
            className="catalog-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              updateParam("busca", searchValue.trim(), "");
            }}
          >
            <div className="catalog-search__wrap">
              <label className="visually-hidden" htmlFor="busca">
                Buscar no mostruário
              </label>
              <Icon name="search" className="icon icon--sm" />
              <input
                id="busca"
                className="input catalog-search__input"
                type="search"
                name="busca"
                autoComplete="off"
                placeholder="Buscar por nome, tecido ou categoria"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
              />
              {searchValue ? (
                <button
                  type="button"
                  className="catalog-search__clear"
                  onClick={() => {
                    setSearchValue("");
                    updateParam("busca", "", "");
                  }}
                  aria-label="Limpar busca"
                  style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)" }}
                >
                  <Icon name="close" className="icon icon--sm" />
                </button>
              ) : null}
            </div>
            <Button type="submit" variant="secondary">
              Buscar
            </Button>
          </form>

          <div className="filter-row" aria-label="Filtrar por categoria">
            {categoryList.map((item) => {
              const active = item.name === category;
              return (
                <Link
                  key={item.name}
                  className="chip"
                  to={buildCategoryUrl(item.name, searchParam, sort)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.name}
                  {item.count != null ? (
                    <span className="chip__count" aria-hidden="true">
                      {item.count}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>

          <div className="toolbar-row">
            <p className="results-count" role="status" aria-live="polite">
              {products.loading
                ? "Buscando peças…"
                : `${products.data?.length || 0} ${
                    products.data?.length === 1 ? "peça encontrada" : "peças encontradas"
                  }`}
            </p>
            <div className="sort-control">
              <label htmlFor="ordenar">Ordenar por</label>
              <select
                id="ordenar"
                className="select"
                value={sort}
                onChange={(event) =>
                  updateParam("ordenar", event.target.value, "relevancia")
                }
              >
                {SORT_OPTIONS.filter((option) => hasUnit2 || option.value !== "relevancia").map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {products.loading ? <ProductGridSkeleton count={8} /> : null}

        {products.error ? (
          <Alert tone="danger" title="O mostruário não carregou">
            <p>{products.error.message}</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={products.reload}
              style={{ marginTop: "var(--space-3)" }}
            >
              Tentar de novo
            </Button>
          </Alert>
        ) : null}

        {!products.loading && !products.error && products.data?.length === 0 ? (
          <div className="empty-state">
            <Icon name="search" className="icon" />
            <h2>Nenhuma peça encontrada</h2>
            <p className="muted">
              Tente outro termo ou remova os filtros para ver a coleção completa.
            </p>
            <Button variant="secondary" onClick={clearFilters}>
              Limpar filtros
            </Button>
          </div>
        ) : null}

        {!products.loading && !products.error && products.data?.length > 0 ? (
          <ProductGrid products={products.data} eagerCount={4} />
        ) : null}

        {hasFilters && !products.loading ? (
          <div style={{ marginTop: "var(--space-8)", textAlign: "center" }}>
            <Button variant="ghost" onClick={clearFilters}>
              Limpar todos os filtros
            </Button>
          </div>
        ) : null}
      </section>
    </>
  );
}

function buildCategoryUrl(category, search, sort) {
  const params = new URLSearchParams();
  if (category && category !== "Todos") params.set("categoria", category);
  if (search) params.set("busca", search);
  if (sort && sort !== "relevancia") params.set("ordenar", sort);
  const query = params.toString();
  return query ? `/produtos?${query}` : "/produtos";
}
