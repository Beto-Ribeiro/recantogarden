import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Recanto Garden: desde 2003 na estrada para Campos do Jordão (SP-123), com mais de 5.000 m² de plantas, flores e vasos.",
  alternates: {
    canonical: "/sobre",
  },
};

const VENUE_PHOTOS = [
  {
    src: "/images/local/estufa-arquitetonica.jpg",
    alt: "Estufa arquitetônica banhada pela luz natural da manhã",
    span: "col-span-12 aspect-[16/9]",
    sizes: "(max-width: 1023px) 94vw, 48vw",
  },
  {
    src: "/images/local/patio-vasos.jpg",
    alt: "Pátio de vasos autorais em barro, travertino e cerâmica",
    span: "col-span-6 aspect-[3/4]",
    sizes: "(max-width: 1023px) 46vw, 24vw",
  },
  {
    src: "/images/local/alameda-verde.jpg",
    alt: "Alameda coberta por pergolado com folhagens tropicais",
    span: "col-span-6 aspect-[3/4]",
    sizes: "(max-width: 1023px) 46vw, 24vw",
  },
  {
    src: "/images/local/atelie-montagem.jpg",
    alt: "Bancada de montagem artesanal de arranjos e orquídeas",
    span: "col-span-12 aspect-[16/10]",
    sizes: "(max-width: 1023px) 94vw, 48vw",
  },
];

export default function SobrePage() {
  const { confirmed } = company;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-5 pb-10 sm:px-6 lg:px-8 lg:pt-28 lg:pb-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-accent">03</span>
              <span className="text-muted">O viveiro</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl">
              {`${confirmed.tagline}.`}
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Mais de 5.000 m² às margens da SP-123 dedicados a espécies
            ornamentais, vasos autorais e montagem na hora.
          </p>

          <div className="flex flex-wrap gap-3">
            <ArrowButton href="/catalogo">Catálogo</ArrowButton>
            <ArrowButton href="/contato" variant="outline">
              Como chegar
            </ArrowButton>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {confirmed.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-[var(--radius-card)] border border-line bg-surface p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {item.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-medium tracking-[-0.02em] text-ink">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-7">
          {VENUE_PHOTOS.map((photo, idx) => (
            <Reveal
              key={photo.src}
              direction="scale"
              delay={idx * 60}
              className={`relative overflow-hidden rounded-[22px] border border-line bg-surface-2 sm:rounded-[28px] ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes={photo.sizes}
                className="object-cover"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
