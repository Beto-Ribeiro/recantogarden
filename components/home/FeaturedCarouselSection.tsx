import Link from "next/link";
import { Carousel } from "@/components/bencho/Carousel";
import { NextDotFillButton } from "@/components/microkit/NextDotFillButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";

export function FeaturedCarouselSection() {
  return (
    <section
      aria-labelledby="heading-curadoria"
      className="mx-auto max-w-6xl overflow-x-clip px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <Reveal className="min-w-0 space-y-4 lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-green">
              Curadoria em destaque
            </p>
            <DemoBadge label="Vitrine conceitual" />
          </div>
          <h2
            id="heading-curadoria"
            className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl"
          >
            Folhagens, flores e vasos escolhidos à mão
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Gire o carrossel com o dedo, o mouse ou as setas do teclado para
            explorar espécies e acabamentos disponíveis no viveiro.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalogo?categoria=${cat.slug}`}
                className="inline-flex min-h-[38px] items-center rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-green hover:bg-surface-2"
              >
                {cat.shortLabel}
              </Link>
            ))}
          </div>

          <div className="pt-2">
            <NextDotFillButton href="/catalogo">
              Ver catálogo completo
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
          <p className="mt-2 text-center text-xs text-muted">
            Arraste horizontalmente ou use ← e → para girar
          </p>
        </Reveal>
      </div>
    </section>
  );
}
