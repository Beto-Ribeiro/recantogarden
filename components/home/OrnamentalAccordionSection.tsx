import { ImageAccordion } from "@/components/bencho/ImageAccordion";
import { NextDotFillButton } from "@/components/microkit/NextDotFillButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";

export function OrnamentalAccordionSection() {
  return (
    <section
      aria-labelledby="heading-ornamentais"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Coleção ornamental
            </p>
            <DemoBadge label="Fotos demonstrativas" />
          </div>
          <h2
            id="heading-ornamentais"
            className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-4xl"
          >
            Texturas e verdes para interiores e varandas
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Passe o cursor ou toque em uma faixa para revelar cada espécie.
          </p>
        </div>

        <NextDotFillButton href="/projetos">
          Ver referências de jardim
        </NextDotFillButton>
      </Reveal>

      <Reveal direction="scale" className="mt-7 flex justify-center">
        <div className="w-full max-w-4xl">
          <ImageAccordion width="100%" height={340} />
        </div>
      </Reveal>
    </section>
  );
}
