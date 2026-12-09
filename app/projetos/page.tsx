import type { Metadata } from "next";
import { CtaBand } from "@/components/home/CtaBand";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Referências de paisagismo, varandas e composição com vasos para inspirar pedidos na Recanto Garden.",
  alternates: {
    canonical: "/projetos",
  },
};

export default function ProjetosPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-5 pb-8 sm:px-6 lg:px-8 lg:pt-28 lg:pb-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="text-accent">02</span>
            <span className="text-muted">Ambientação</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
            Projetos
          </h1>
        </div>

        <ProjectGrid projects={projects} />
      </section>

      <CtaBand />
    </>
  );
}
