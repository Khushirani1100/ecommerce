// components/HeaderMenu.tsx
"use client";
import { headerData } from '@/constants/data'
import React from 'react'
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";

const HeaderMenu = () => {
  const pathname=usePathname();
  console.log("hello",pathname);

  return (
    <nav className="hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-semibold text-lightColor">
      {headerData?.map((item)=>(
        <Link key= {item?.title} 
              href={item?.href} 
              className={cn(
                "relative font-medium hover:text-shop_light_green transition-colors",
                pathname === item.href &&
                  "text-shop_light_green"
              )}
            >
        {item?.title}
        <span className={`absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-shop_light_green group-hover:w-1/2 hoverEffect group-hover:left-0`} />
        <span className={`absolute -bottom-0.5 right-1/2 w-0 h-0.5 bg-shop_light_green group-hover:w-1/2 hoverEffect group-hover:right-0`} />
        </Link>
      ))}
    </nav>
  );
};

export default HeaderMenu
