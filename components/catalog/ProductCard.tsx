import Image from "next/image";
import Link from "next/link";
import { categoryMap } from "@/data/categories";
import type { Product } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = categoryMap.get(product.category);

  return (
    <Link
      href={`/catalogo/${product.slug}`}
      className="rg-card group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-transform"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          loading="lazy"
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 23vw"
          className="rg-card-media object-cover object-center"
        />
        {product.model3d ? (
          <span
            aria-label="Disponível em 3D"
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-[var(--radius-chip)] border border-line/80 bg-surface/92 px-2 py-1 text-[11px] font-semibold text-green backdrop-blur-xs"
          >
            <Icon name="cube" size={13} />
            <span>3D</span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
            {category?.shortLabel ?? product.category}
          </p>
          <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-ink sm:text-lg">
            {product.name}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
          <span>Ver detalhes</span>
          <Icon
            name="arrow"
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
