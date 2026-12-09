"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/types";

interface ProductGalleryProps {
  gallery: ProductImage[];
  productName: string;
}

export function ProductGallery({ gallery, productName }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const current = gallery[active] ?? gallery[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface-2">
        <Image
          src={current.src}
          alt={current.alt || productName}
          fill
          preload
          loading="eager"
          sizes="(max-width: 1023px) 94vw, 46vw"
          className="object-cover"
        />
      </div>

      {gallery.length > 1 ? (
        <div
          role="group"
          aria-label="Fotos do produto"
          className="flex gap-2.5 overflow-x-auto pb-1"
        >
          {gallery.map((img, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Ver foto ${idx + 1} de ${gallery.length}`}
                aria-pressed={isSelected}
                className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-[var(--radius-chip)] border-2 transition-opacity cursor-pointer ${
                  isSelected
                    ? "border-accent opacity-100"
                    : "border-line opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
