export const API = process.env.NEXT_PUBLIC_API_URL!;

export type Variant = { id: number; color: string | null; size: string | null; stock: number };
export type Category = { id: number; name: string; slug: string; description: string | null; is_active?: boolean; products_count?: number, covers?: string[] };
export type Product = {
  id: number; name: string; slug: string; description: string | null; care_info: string | null;
  price: number; stock: number; shopee_url: string | null; is_featured: boolean; is_active: boolean;
  total_stock: number; stock_status: "in_stock" | "low_stock" | "sold_out";
  category: { id: number; name: string; slug: string } | null;
  images: { id: number; url: string }[];
  variants: Variant[];
  created_at: string;
};
export type Promotion = { id: number; title: string; description: string | null; image_url: string | null; link_url: string | null };
export type Paginated<T> = { data: T[]; meta: { current_page: number; last_page: number; total: number } };

async function get<T>(path: string, revalidate = 60): Promise<T | null> {
  const res = await fetch(`${API}${path}`, { next: { revalidate }, headers: { Accept: "application/json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

export const getProducts = async (qs = "") => (await get<Paginated<Product>>(`/products${qs}`))!;
export const getProduct = async (slug: string) => (await get<{ data: Product }>(`/products/${slug}`))?.data ?? null;
export const getCategories = async () => (await get<Category[]>("/categories"))!;
export const getPromotions = async () => (await get<Promotion[]>("/promotions"))!;

export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);