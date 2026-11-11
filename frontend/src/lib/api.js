const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, { status = 0, details = [] } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

function toQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "" || value === false) return;
    search.set(key, String(value));
  });
  const query = search.toString();
  return query ? `?${query}` : "";
}

async function request(path, { method = "GET", body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      signal,
      headers: {
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError(
      "Não foi possível falar com o ateliê. Verifique sua conexão e tente de novo.",
    );
  }

  if (!response.ok) {
    let payload = {};
    try {
      payload = await response.json();
    } catch {
      payload = {};
    }
    throw new ApiError(payload.detail || "Algo deu errado por aqui. Tente novamente.", {
      status: response.status,
      details: payload.errors || [],
    });
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  store: (signal) => request("/api/store", { signal }),
  categories: (signal) => request("/api/categories", { signal }),
  products: (params = {}, signal) => request(`/api/products${toQuery(params)}`, { signal }),
  product: (slug, signal) => request(`/api/products/${encodeURIComponent(slug)}`, { signal }),
  createOrder: (payload, signal) =>
    request("/api/orders", { method: "POST", body: payload, signal }),
  order: (code, signal) => request(`/api/orders/${encodeURIComponent(code)}`, { signal }),
};
