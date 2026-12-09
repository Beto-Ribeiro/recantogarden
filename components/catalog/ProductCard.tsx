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
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-2">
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
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-line/80 bg-surface/92 px-2.5 py-1 font-mono text-[10px] font-medium text-green backdrop-blur-xs"
          >
            <Icon name="cube" size={12} />
            <span>3D</span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-center p-3.5 sm:p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {category?.shortLabel ?? product.category}
        </p>
        <h3 className="mt-1 font-display text-base font-medium leading-snug tracking-[-0.015em] text-ink sm:text-lg">
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
