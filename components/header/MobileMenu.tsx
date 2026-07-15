// components/header/ MobileMenu.tsx
"use client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Menu } from "lucide-react";
import Link from "next/link";
import { headerData } from "@/constants/data";

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger>

        <Menu className="lg:hidden" />

      </SheetTrigger>

      <SheetContent side="left">

        <div className="mt-10 flex flex-col gap-6">

          {headerData.map((item) => (
            <Link key={item.title} href={item.href}>
              {item.title}
            </Link>
          ))}

        </div>

      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;