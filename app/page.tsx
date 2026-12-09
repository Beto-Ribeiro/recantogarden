import { BrandStorySection } from "@/components/home/BrandStorySection";
import { FeaturedCarouselSection } from "@/components/home/FeaturedCarouselSection";
import { Hero } from "@/components/home/Hero";
import { OrnamentalAccordionSection } from "@/components/home/OrnamentalAccordionSection";
import { Showcase3DSection } from "@/components/home/Showcase3DSection";
import { VisitMapSection } from "@/components/home/VisitMapSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCarouselSection />
      <BrandStorySection />
      <Showcase3DSection />
      <OrnamentalAccordionSection />
      <VisitMapSection />
    </>
  );
}
