import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

export function CategoryRail() {
  return (
    <section
      aria-labelledby="heading-categorias"
      className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Catálogo por seção
          </p>
          <h2
            id="heading-categorias"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Explore o viveiro
          </h2>
        </div>
        <Link
          href="/catalogo"
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Ver tudo
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/catalogo?categoria=${cat.slug}`}
            className="rg-card group flex w-[42vw] max-w-[190px] shrink-0 snap-start flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface lg:w-auto lg:max-w-none"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
              <Image
                src={cat.image}
                alt={cat.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1023px) 42vw, 24vw"
                className="rg-card-media object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="font-serif text-sm font-semibold text-ink sm:text-base">
                {cat.label}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
