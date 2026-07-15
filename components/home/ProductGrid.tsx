import { getProducts } from "@/services/product.services";
import ProductCard from "@/components/product/ProductCard";
import SectionTitle from "@/components/common/SectionTitle";

const ProductGrid = async () => {
  try {
    const products = await getProducts();

    if (!products.length) {
      return (
        <div className="py-20 text-center">
          No Products Found
        </div>
      );
    }

    return (
      <section className="py-12">

        <SectionTitle
          title="Featured Products"
          subtitle="Latest products from Fake Store API"
        />

        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-8"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>
    );
  } catch (error) {
    return (
      <div className="py-20 text-center text-red-500">
        Failed to load products.
      </div>
    );
  }
};

export default ProductGrid;