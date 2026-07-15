



import Container from "@/components/common/Container";
import HeroBanner from "./HeroBanner";
import CategoryHighlights from "./CategoryHighlights";

const Hero = () => {
  return (
    <section className="py-8">
      <Container className="space-y-8">
        <HeroBanner />
        <CategoryHighlights />
      </Container>
    </section>
  );
};

export default Hero;