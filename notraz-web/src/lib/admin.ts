const API = process.env.NEXT_PUBLIC_API_URL!;

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem("notraz_token"));

export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const isForm = init.body instanceof FormData;

  const res = await fetch(`${API}/admin${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(isForm ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (res.status === 401) {
    localStorage.removeItem("notraz_token");
    window.location.href = "/admin/login";
    throw new Error("Sesi berakhir");
  }
  if (res.status === 204) return undefined as T;

  const json = await res.json();
  if (!res.ok) throw new Error(json.errors ? Object.values<string[]>(json.errors)[0][0] : json.message ?? "Terjadi kesalahan");
  return json;
}