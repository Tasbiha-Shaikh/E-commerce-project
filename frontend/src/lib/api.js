const API = process.env.NEXT_PUBLIC_API_URL;

const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem("token") : null;

const headers = () => ({
  "Content-Type": "application/json",
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

async function request(path, opts = {}) {
  const res = await fetch(`${API}${path}`, {
    cache: "no-store",
    ...opts,
    headers: { ...headers(), ...opts.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const api = {
  register: (body) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  getProducts: () => request("/products"),
  getProduct: (slug) => request(`/products/${slug}`),
  placeOrder: (body) =>
    request("/orders", { method: "POST", body: JSON.stringify(body) }),
  myOrders: () => request("/orders/my"),
};