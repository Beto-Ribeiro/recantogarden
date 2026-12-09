import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Icon } from "@/components/ui/Icon";
import { waLink } from "@/lib/whatsapp";
import { HeroInteractive } from "./HeroInteractive";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className="relative min-h-[78svh] overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface-2 sm:min-h-[68svh] lg:grid lg:min-h-[72svh] lg:grid-cols-12">
        {/* Composição fotográfica protagonista */}
        <div className="relative min-h-[78svh] sm:min-h-[68svh] lg:col-span-12 lg:min-h-[72svh]">
          <Image
            src="/images/hero/viveiro-flores.jpg"
            alt="Flores tropicais vermelhas e amarelas cultivadas na estufa de um viveiro"
            fill
            preload
            loading="eager"
            fetchPriority="high"
            data-hero-lcp="true"
            sizes="(max-width: 640px) 96vw, (max-width: 1200px) 94vw, 1152px"
            className="rg-hero-media object-cover object-[56%_45%] lg:object-[65%_42%]"
          />

          {/* Scrim editorial apenas onde há leitura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121914]/92 via-[#121914]/45 to-transparent lg:bg-gradient-to-r lg:from-[#121914]/88 lg:via-[#121914]/42 lg:to-transparent"
          />

          <HeroInteractive />

          <div className="relative z-10 flex min-h-[78svh] flex-col justify-end p-5 sm:min-h-[68svh] sm:p-8 lg:min-h-[72svh] lg:max-w-xl lg:justify-center lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E9DFCF]">
              SP-123 · Estrada para Campos do Jordão
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl">
              Plantas, flores e jardins desde 2003
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E7E2D8] sm:text-base">
              Mais de 5.000 m² com espécies ornamentais, vasos e montagem na
              hora para sua casa ou projeto.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ArrowButton href="/catalogo" variant="light">
                Ver catálogo
              </ArrowButton>
              <a
                href={waLink(
                  "Olá! Vim pelo site da Recanto Garden e quero falar sobre plantas ou orçamento."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-chip)] border border-white/40 bg-[#131915]/55 px-4 py-2.5 text-sm font-medium text-[#FFFDF8] backdrop-blur-xs transition-colors hover:bg-[#131915]/80"
              >
                <Icon name="whatsapp" size={17} />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
