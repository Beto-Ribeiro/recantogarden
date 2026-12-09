import Link from "next/link";
import { Carousel } from "@/components/bencho/Carousel";
import { NextDotFillButton } from "@/components/microkit/NextDotFillButton";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";

export function FeaturedCarouselSection() {
  return (
    <section
      id="curadoria"
      aria-labelledby="heading-curadoria"
      className="mx-auto max-w-6xl overflow-x-clip px-4 pt-12 sm:px-6 lg:px-8 lg:pt-20"
    >
      <div className="border-t border-line pt-10 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="text-accent">01</span>
                <span className="text-muted">Curadoria</span>
              </div>
              <h2
                id="heading-curadoria"
                className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl"
              >
                Espécies de destaque.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 5).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/catalogo?categoria=${cat.slug}`}
                  className="inline-flex min-h-[38px] items-center rounded-full border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-green hover:bg-surface-2"
                >
                  {cat.shortLabel}
                </Link>
              ))}
            </div>

            <div>
              <NextDotFillButton href="/catalogo">
                Ver catálogo
              </NextDotFillButton>
            </div>
          </Reveal>

          <Reveal
            direction="scale"
            className="flex min-w-0 flex-col items-center py-2 lg:col-span-7"
          >
            <div className="relative flex h-[250px] w-full max-w-[476px] items-center justify-center overflow-hidden sm:h-[340px]">
              <div className="shrink-0 origin-center scale-[0.68] min-[400px]:scale-[0.76] sm:scale-100">
                <Carousel />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
