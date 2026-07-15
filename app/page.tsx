// app/page.tsx
import React from 'react'
import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/home/ProductGrid";
import Container from "@/components/common/Container";


// const Home = () => {
//   return (
//     <main>
//       <Hero />
//     </main>
//   )
// }

// export default Home


export default function Home() {
  return (
    <main>

      <Hero />

      <Container>
        <ProductGrid />
      </Container>

    </main>
  );
}