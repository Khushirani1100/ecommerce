import ProductSearch from "./ProductSearch";
import CategoryFilter from "./CategoryFilter";
import ProductSort from "./ProductSort";

export default function ProductFilters() {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-white p-4">
      <ProductSearch />

      <div className="flex gap-3">
        <CategoryFilter />
        <ProductSort />
      </div>
    </div>
  );
}