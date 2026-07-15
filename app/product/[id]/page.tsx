import { notFound } from "next/navigation";

import ProductDetails from "@/components/product/ProductDetails";
import ProductGrid from "@/components/product/ProductGrid";

import {
  getProduct,
  getProducts,
} from "@/services/product.services";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  try {
    const product = await getProduct(id);

    // Fetch all products
    const products = await getProducts();

    // Related products (same category, excluding current product)
    const relatedProducts = products
      .filter(
        (item) =>
          item.category === product.category &&
          item.id !== product.id
      )
      .slice(0, 4);

    return (
      <>
        {/* Product Details */}
        <ProductDetails product={product} />

        {/* Related Products */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="mb-8 text-3xl font-bold">
              Related Products
            </h2>

            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      </>
    );
  } catch {
    notFound();
  }
}