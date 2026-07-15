"use client";

import Link from "next/link";

import { Product } from "@/types/product";

import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductRating from "./ProductRating";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div
      className="
      group
      relative
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-2xl
      border
      bg-white
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-xl
      "
    >
      <WishlistButton product={product} />

      <Link href={`/product/${product.id}`}>
        <ProductImage
          image={product.image}
          title={product.title}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">

        <ProductInfo
          title={product.title}
          category={product.category}
        />

        {/* Push remaining content to bottom */}
        <div className="mt-auto space-y-3">

          <ProductRating
            rate={product.rating.rate}
            count={product.rating.count}
          />

          <ProductPrice
            price={product.price}
          />

          <AddToCartButton product={product} />

        </div>

      </div>
    </div>
  );
};

export default ProductCard;