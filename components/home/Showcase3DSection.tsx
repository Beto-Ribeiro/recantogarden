import Image from "next/image";
import Link from "next/link";
import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";

export function Showcase3DSection() {
  const items3D = products.filter((p) => Boolean(p.model3d));

  return (
    <section
      aria-labelledby="heading-vitrine-3d"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div className="overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface-2/65 p-6 sm:p-8 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green px-3 py-1 text-xs font-semibold text-accent-ink">
                <Icon name="cube" size={14} />
                <span>Estúdio 3D</span>
              </span>
              <DemoBadge label="Carregamento sob demanda" />
            </div>

            <h2
              id="heading-vitrine-3d"
              className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl"
            >
              Observe cada planta em vaso de todos os ângulos
            </h2>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Selecionamos três composições em vaso para você girar em 360°,
              aproximar detalhes da folhagem e avaliar a proporção antes de
              visitar a loja ou conversar com nossa equipe.
            </p>

            <div className="pt-2">
              <WhiteContactOrbitButton
                href="/catalogo?somente3d=1"
                variant="dark"
              >
                Ver flores em 3D
              </WhiteContactOrbitButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-7">
            {items3D.map((item, idx) => (
              <Reveal
                key={item.id}
                direction="scale"
                delay={idx * 80}
                className={idx === 1 ? "rg-scroll-float" : undefined}
              >
                <Link
                  href={`/catalogo/${item.slug}`}
                  className="rg-card group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface"
                >
                  <div className="rg-studio-stage relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={item.model3d!.poster}
                      alt={item.model3d!.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 767px) 30vw, 18vw"
                      className="rg-card-media object-contain p-2 sm:p-3"
                    />
                    <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-surface/92 px-2 py-0.5 text-[10px] font-semibold text-green border border-line">
                      3D
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="font-serif text-xs font-semibold leading-snug text-ink sm:text-sm">
                      {item.name}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
