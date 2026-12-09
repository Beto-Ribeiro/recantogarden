import { CardSwap } from "@/components/bencho/CardSwap";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Reveal } from "@/components/ui/Reveal";

const SERVICES = [
  {
    index: "01",
    title: "Montagem na hora",
    brief: "Planta e vaso compostos no ato.",
  },
  {
    index: "02",
    title: "Arranjos autorais",
    brief: "Composições frescas sob medida.",
  },
  {
    index: "03",
    title: "Eventos",
    brief: "Flores selecionadas sob encomenda.",
  },
  {
    index: "04",
    title: "Entrega no Vale",
    brief: "Taubaté, Campos e região.",
  },
];

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="heading-historia"
      className="mx-auto max-w-6xl overflow-x-clip px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div className="border-t border-line pt-10 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 space-y-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="text-accent">05</span>
                <span className="text-muted">Essência</span>
              </div>
              <h2
                id="heading-historia"
                className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl"
              >
                Desde 2003.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Mais de duas décadas reunindo botânica de alto padrão e montagem
              autoral na SP-123.
            </p>

            <div>
              <ArrowButton href="/sobre" variant="outline">
                Sobre o viveiro
              </ArrowButton>
            </div>
          </Reveal>

          <Reveal
            direction="scale"
            className="flex min-w-0 flex-col items-center lg:col-span-6"
          >
            <div className="relative flex h-[270px] w-full max-w-[360px] items-center justify-center overflow-hidden sm:h-[350px]">
              <div className="shrink-0 origin-center scale-[0.76] min-[400px]:scale-[0.86] sm:scale-100">
                <CardSwap />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.index} delay={idx * 60} className="min-w-0">
              <span className="font-mono text-xs text-accent">
                {service.index}
              </span>
              <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.015em] text-ink">
                {service.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{service.brief}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
