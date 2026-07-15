// components/Header.tsx
import React from 'react'
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";
import HeaderMenu from "./HeaderMenu";
import HeaderActions from "./HeaderActions";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <Container>

        <div className="h-20 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <MobileMenu />

            <Logo />

          </div>

          <HeaderMenu />

          <SearchBar />

          <HeaderActions />

        </div>

      </Container>
    </header>
  );
};

export default Header;
