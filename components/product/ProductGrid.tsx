import { getProducts } from "@/services/product.services";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { Product } from "@/types/product";

interface Props {
  products?: Product[]; // Optional
  search?: string;
  category?: string;
  sort?: string;
  page?: number;
}

const PAGE_SIZE = 8;

export default async function ProductGrid({
  products,
  search,
  category,
  sort,
  page = 1,
}: Props) {
  // Use passed products or fetch from API
  let allProducts = products ?? (await getProducts());

  // Search
  if (search) {
    allProducts = allProducts.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Category
  if (category && category !== "all") {
    allProducts = allProducts.filter(
      (item) => item.category === category
    );
  }

  // Sorting
  if (sort === "price-asc") {
    allProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    allProducts.sort((a, b) => b.price - a.price);
  }

  // Pagination
  const totalPages = Math.ceil(allProducts.length / PAGE_SIZE);

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const paginatedProducts = allProducts.slice(start, end);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      {/* Hide pagination for Related Products */}
      {!products && (
        <Pagination
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  );
}