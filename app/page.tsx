import { CategoryRail } from "@/components/home/CategoryRail";
import { CtaBand } from "@/components/home/CtaBand";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { ProjectsTeaser } from "@/components/home/ProjectsTeaser";
import { Services } from "@/components/home/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryRail />
      <FeaturedProducts />
      <Services />
      <ProjectsTeaser />
      <CtaBand />
    </>
  );
}
