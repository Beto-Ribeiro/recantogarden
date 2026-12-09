import Image from "next/image";
import { CountUpNumber } from "@/components/microkit/CountUpNumber";
import { Reveal } from "@/components/ui/Reveal";

const GALLERY = [
  {
    index: "01",
    label: "Estufa principal",
    src: "/images/local/estufa-arquitetonica.jpg",
    alt: "Estufa arquitetônica da Recanto Garden banhada por luz natural da manhã",
    spanClass: "col-span-12 lg:col-span-8 aspect-[16/10]",
    sizes: "(max-width: 1023px) 94vw, 64vw",
  },
  {
    index: "02",
    label: "Pátio de vasos",
    src: "/images/local/patio-vasos.jpg",
    alt: "Pátio externo com vasos autorais em barro, travertino e cerâmica fosca",
    spanClass: "col-span-6 lg:col-span-4 aspect-[3/4] lg:aspect-auto lg:h-full",
    sizes: "(max-width: 1023px) 46vw, 30vw",
  },
  {
    index: "03",
    label: "Alameda verde",
    src: "/images/local/alameda-verde.jpg",
    alt: "Alameda coberta por pergolado de madeira com folhagens e palmeiras",
    spanClass: "col-span-6 lg:col-span-5 aspect-[3/4] lg:aspect-auto lg:h-full",
    sizes: "(max-width: 1023px) 46vw, 38vw",
  },
  {
    index: "04",
    label: "Ateliê de montagem",
    src: "/images/local/atelie-montagem.jpg",
    alt: "Bancada em travertino e madeira para montagem de vasos e orquídeas na hora",
    spanClass: "col-span-12 lg:col-span-7 aspect-[16/10]",
    sizes: "(max-width: 1023px) 94vw, 56vw",
  },
];

export function AtelierSpaceSection() {
  return (
    <section
      aria-labelledby="heading-espaco"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div className="border-t border-line pt-10 sm:pt-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase">
              <span className="text-accent">02</span>
              <span className="text-muted">O Espaço</span>
            </div>
            <h2
              id="heading-espaco"
              className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Arquitetura viva.
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            SP-123 · Km 9,5
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-12 gap-3 sm:gap-5">
          {GALLERY.map((item, idx) => (
            <Reveal
              key={item.index}
              direction="scale"
              delay={idx * 60}
              className={`rg-card group relative overflow-hidden rounded-[22px] border border-line/70 bg-surface-2 sm:rounded-[28px] ${item.spanClass}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes={item.sizes}
                className="rg-card-media object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070807]/68 via-transparent to-transparent"
              />
              <p className="pointer-events-none absolute bottom-3.5 left-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4F0]/90 sm:bottom-4 sm:left-5">
                <span className="text-white/55">{item.index} /</span>{" "}
                {item.label}
              </p>
            </Reveal>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6 sm:mt-10 sm:gap-8 sm:py-8">
          <div className="flex min-w-0 flex-col justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-xs">
              Fundação
            </dt>
            <dd className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              <CountUpNumber value={2003} useGrouping={false} />
            </dd>
          </div>
          <div className="flex min-w-0 flex-col justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-xs">
              Área física
            </dt>
            <dd className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              <CountUpNumber value={5000} prefix="+" suffix=" m²" />
            </dd>
          </div>
          <div className="flex min-w-0 flex-col justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-xs">
              Aberto
            </dt>
            <dd className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              <CountUpNumber value={365} suffix=" d" />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
