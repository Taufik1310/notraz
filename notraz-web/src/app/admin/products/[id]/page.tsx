// src/app/admin/products/[id]/page.tsx
import ProductForm from "@/components/ProductForm";
export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductForm id={id} />;
}