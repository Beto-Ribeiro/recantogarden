import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Explore flores, árvores, plantas ornamentais, palmeiras, arbustos, vasos, insumos e itens de jardinagem da Recanto Garden.",
  alternates: {
    canonical: "/catalogo",
  },
};

export default function CatalogoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-5 pb-10 sm:px-6 lg:px-8 lg:pt-28 lg:pb-14">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-accent">01</span>
          <span className="text-muted">Seleção viva</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
          Catálogo
        </h1>
      </div>

      <Suspense
        fallback={
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] animate-pulse rounded-[var(--radius-card)] bg-surface-2"
              />
            ))}
          </div>
        }
      >
        <CatalogBrowser products={products} categories={categories} />
      </Suspense>
    </section>
  );
}
