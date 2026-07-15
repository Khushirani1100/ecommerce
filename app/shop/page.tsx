import Container from "@/components/common/Container";
import ProductFilters from "@/components/product/ProductFilters";
import ProductGrid from "@/components/product/ProductGrid";

interface Props {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <Container className="py-10">
      <ProductFilters />

      <ProductGrid
        search={params.q}
        category={params.category}
        sort={params.sort}
        page={Number(params.page ?? "1")}
      />
    </Container>
  );
}