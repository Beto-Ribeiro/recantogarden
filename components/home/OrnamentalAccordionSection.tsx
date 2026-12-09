import { ImageAccordion } from "@/components/bencho/ImageAccordion";
import { NextDotFillButton } from "@/components/microkit/NextDotFillButton";
import { Reveal } from "@/components/ui/Reveal";

export function OrnamentalAccordionSection() {
  return (
    <section
      aria-labelledby="heading-ornamentais"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div className="border-t border-line pt-10 sm:pt-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-accent">03</span>
              <span className="text-muted">Coleção</span>
            </div>
            <h2
              id="heading-ornamentais"
              className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Espécies & texturas.
            </h2>
          </div>

          <NextDotFillButton href="/projetos">Projetos</NextDotFillButton>
        </Reveal>

        <Reveal direction="scale" className="mt-8">
          <div className="w-full">
            <ImageAccordion width="100%" height={380} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
