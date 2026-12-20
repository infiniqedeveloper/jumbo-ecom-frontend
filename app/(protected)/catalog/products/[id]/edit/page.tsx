import NewProduct from "@/modules/products/new-product";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <NewProduct productId={id} />;
}
