"use client";
import Image from "next/image";
import { Product } from "@/types/product";
import ProductRating from "./ProductRating";
import ProductPrice from "./ProductPrice";
import AddToCartButton from "./AddToCartButton";
import Container from "../common/Container";

interface Props {
  product: Product;
}

export default function ProductDetails({ product }: Props) {
  
  return (
    <Container className="py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 ">

        <div className="relative flex h-[500px] items-center justify-center rounded-xl border bg-white p-10">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-10"
          />
        </div>

        <div className="space-y-6">

          <span className="rounded bg-green-100 px-3 py-1 text-sm capitalize text-green-700">
            {product.category}
          </span>

          <h1 className="text-4xl font-bold">
            {product.title}
          </h1>

          <ProductRating
            rate={product.rating.rate}
            count={product.rating.count}
          />

          <ProductPrice price={product.price} />

          <p className="leading-8 text-gray-600">
            {product.description}
          </p>

          <AddToCartButton product={product} />

        </div>
      </div>
    </Container>
  );
}