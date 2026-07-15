import Link from "next/link";
import Container from "@/components/common/Container";

export default function EmptyCart() {
  return (
    <Container className="py-24 text-center">

      <h2 className="text-3xl font-bold">
        Your Cart is Empty
      </h2>

      <p className="mt-4 text-gray-500">
        Add products to your cart and come back.
      </p>

      <Link
        href="/shop"
        className="mt-6 inline-block rounded-lg bg-shop_light_green px-6 py-3 text-white"
      >
        Continue Shopping
      </Link>

    </Container>
  );
}