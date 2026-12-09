import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Referências visuais ilustrativas de paisagismo, varandas e composição com vasos para inspirar pedidos na Recanto Garden.",
  alternates: {
    canonical: "/projetos",
  },
};

export default function ProjetosPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Portfólio demonstrativo
            </p>
            <DemoBadge label="Fotos de referência · não são obras próprias" />
          </div>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Ideias de jardim e ambientação
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            Exemplos ilustrativos de como combinar espécies, cercas vivas e
            vasos. As fotos definitivas serão substituídas pelo portfólio real
            da loja após aprovação.
          </p>
        </div>

        <ProjectGrid projects={projects} />
      </section>

      <CtaBand />
    </>
  );
}
