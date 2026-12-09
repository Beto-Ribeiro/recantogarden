import Link from "next/link";
import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { Icon } from "@/components/ui/Icon";
import { FlowerDisintegrationHero } from "./FlowerDisintegrationHero";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-bg px-2.5 pt-2.5 pb-4 sm:px-4 sm:pt-4 lg:px-5 lg:pt-4 lg:pb-6"
    >
      <div className="relative min-h-[calc(100svh-108px)] w-full overflow-hidden rounded-[28px] bg-[#070807] text-[#F5F4F0] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:rounded-[34px] lg:min-h-[calc(100svh-36px)] lg:rounded-[40px]">
        {/* Subtle atmospheric depth behind flower */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(44,62,48,0.24) 0%, rgba(16,18,16,0.12) 45%, transparent 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "radial-gradient(circle at 67% 50%, rgba(44,62,48,0.24) 0%, rgba(16,18,16,0.12) 45%, transparent 72%)",
          }}
        />

        {/* Mobile-only minimal brand logo inside top-left of Hero (no top menu bar) */}
        <div className="absolute top-5 left-5 z-20 lg:hidden">
          <Link
            href="/"
            aria-label="Recanto Garden — Página inicial"
            className="inline-flex min-h-[44px] items-center gap-3 text-white"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] font-display text-xs font-medium tracking-wider text-white">
              RG
            </span>
            <span className="font-display text-lg font-medium tracking-[-0.02em] text-white">
              Recanto Garden
            </span>
          </Link>
        </div>

        {/* Realistic botanical particle layer */}
        <div className="absolute inset-0">
          <FlowerDisintegrationHero />
        </div>

        {/* Legibility scrim behind copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070807] via-[#070807]/55 to-transparent lg:bg-gradient-to-r lg:from-[#070807]/88 lg:via-[#070807]/32 lg:to-transparent"
        />

        {/* Content layer: bottom-left on mobile, center-left on desktop */}
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100svh-108px)] max-w-6xl flex-col justify-end px-6 pt-24 pb-18 sm:px-10 lg:min-h-[calc(100svh-36px)] lg:justify-center lg:px-12 lg:py-24">
          <div className="pointer-events-auto max-w-xl">
            <h1
              id="hero-heading"
              className="font-display text-[2.45rem] font-medium leading-[1.02] tracking-[-0.03em] text-[#F5F4F0] sm:text-6xl lg:text-[4.5rem]"
            >
              Natureza em
              <br />
              estado de arte.
            </h1>
            <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-white/65 sm:mt-4 sm:max-w-sm sm:text-base">
              Espécies ornamentais, vasos autorais e 5.000 m² na SP-123.
            </p>

            <div className="mt-6 sm:mt-7">
              <WhiteContactOrbitButton
                href="/catalogo"
                variant="alabaster"
                iconName="arrowUpRight"
              >
                Explorar catálogo
              </WhiteContactOrbitButton>
            </div>
          </div>
        </div>

        {/* Bottom-center downward scroll cue */}
        <a
          href="#curadoria"
          aria-label="Explorar página"
          className="absolute bottom-4 left-1/2 z-20 inline-flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-white/50 hover:text-white sm:bottom-6 lg:size-11"
        >
          <Icon name="arrowDown" size={16} />
        </a>
      </div>
    </section>
  );
}
