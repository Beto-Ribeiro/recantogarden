import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { DemoBadge } from "@/components/ui/DemoBadge";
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
    <section className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-14 lg:px-8">
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Catálogo digital
          </p>
          <DemoBadge label="Itens demonstrativos · consulte estoque" />
        </div>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Plantas, vasos e jardinagem
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Navegue pelas categorias ou busque por nome. Como a loja atualiza lotes
          diariamente, os preços e a disponibilidade são confirmados direto pelo
          WhatsApp.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-surface-2"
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
