import { ProductCard } from "@/components/catalog/ProductCard";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { products } from "@/data/products";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section
      aria-labelledby="heading-destaques"
      className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Seleção inicial
            </p>
            <DemoBadge label="Catálogo demonstrativo" />
          </div>
          <h2
            id="heading-destaques"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Espécies e vasos em destaque
          </h2>
        </div>

        <ArrowButton href="/catalogo" variant="outline">
          Abrir catálogo completo
        </ArrowButton>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
