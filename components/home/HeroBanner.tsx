// components/ home/HeroBanner.tsx

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const HeroBanner = () => {
    return (
        <div
            className="
      relative
      overflow-hidden
      rounded-3xl
      bg-gradient-to-r
      from-green-900
      via-green-700
      to-green-500
      px-8
      py-20
      md:px-16 lg:px-20">
            <div className="relative z-20 max-w-xl lg:max-w-[50%] text-white">

                <p className="uppercase tracking-[5px] text-sm mb-3">
                    New Collection
                </p>

                <h1 className="text-4xl md:text-6xl font-black leading-tight">
                    Discover
                    <br />
                    Your Style
                </h1>

                <p className="mt-6 text-white/90 text-lg">
                    Shop premium fashion, electronics, jewelry and more at the
                    best prices.
                </p>

                <Link href="/shop">
                <Button
  size="lg"
  className="
    mt-8
    rounded-full
    bg-black
    px-8
    text-white
    transition-all
    duration-300
    hover:bg-white
    hover:text-green-700
    hover:scale-105
  "
>
                        Shop Now
                    </Button>
                </Link>

            </div>

            <div
                className="
        absolute
        right-[-80px]
        top-[-50px]
        h-72
        w-72
        rounded-full
        bg-white/10"
            />

            <div
                className="
        absolute
        bottom-[-80px]
        right-40
        h-52
        w-52
        rounded-full
        bg-white/10"
            />
            {/* Hero Image */}
<div
  className="
    absolute
    right-6
    bottom-0
    hidden
    md:flex
    items-end
    justify-center
    w-[45%]
    h-[80%]
    z-10
  "
>
  <Image
    src="/images/hero1.png" 
    alt="Hero Products"
    width={500}
    height={500}
    priority
    className="
      object-contain
      max-h-[520px]
      w-100%
      drop-shadow-2xl
      transition-transform
      duration-500
      hover:scale-100
    "
  />
</div>
        </div>
    );
};

export default HeroBanner;