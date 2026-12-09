import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { FlowerDisintegrationHero } from "./FlowerDisintegrationHero";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] w-full overflow-hidden border-b border-line/70 bg-bg"
    >
      {/* Fundo orgânico suave em tela inteira */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 46%, color-mix(in srgb, var(--surface-2) 60%, var(--sage) 18%) 0%, transparent 60%)",
        }}
      />

      {/* Flor ornamental em Particle Disintegration ocupando 100% da hero */}
      <div className="absolute inset-0">
        <FlowerDisintegrationHero />
      </div>

      {/* Camada de leitura mobile-first em baixo no celular e à esquerda no desktop */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pt-24 pb-28 sm:px-8 lg:justify-center lg:px-10 lg:py-24">
        <div className="pointer-events-auto max-w-xl rounded-[var(--radius-float)] bg-bg/84 p-5 backdrop-blur-xs lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green">
            SP-123 · Estrada para Campos do Jordão
          </p>
          <h1
            id="hero-heading"
            className="mt-3 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Plantas, flores e jardins desde 2003
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Catálogo vivo com mais de 5.000 m² de espécies ornamentais, vasos de
            barro e montagem na hora para transformar espaços.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <WhiteContactOrbitButton href="/catalogo" variant="accent">
              Explorar catálogo
            </WhiteContactOrbitButton>
          </div>
        </div>
      </div>
    </section>
  );
}
