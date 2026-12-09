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

export default function SobrePage() {
  const { confirmed } = company;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-14 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-green">
            Quem somos
          </p>
          <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {confirmed.tagline}
          </h1>
          <p className="text-base leading-relaxed text-muted">
            {confirmed.aboutShort}
          </p>
          <p className="text-base leading-relaxed text-muted">
            {confirmed.mission}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <ArrowButton href="/catalogo">Explorar catálogo</ArrowButton>
            <ArrowButton href="/contato" variant="outline">
              Como chegar
            </ArrowButton>
          </div>
        </div>

        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface-2">
            <Image
              src="/images/hero/estufa-suspensa.jpg"
              alt="Vasos floridos suspensos no interior de uma estufa iluminada"
              fill
              preload
              loading="eager"
              sizes="(max-width: 1023px) 94vw, 48vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {confirmed.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-5"
          >
            <p className="text-xs font-medium text-muted">{item.label}</p>
            <p className="mt-1 font-serif text-xl font-semibold text-ink sm:text-2xl">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Seções presentes na loja física
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          No espaço presencial da {confirmed.address.landmark}, você também
          encontra atendimento para varejo e atacado em:{" "}
          {confirmed.siteCategoriesReference.join(", ")}.
        </p>
      </div>
    </section>
  );
}
