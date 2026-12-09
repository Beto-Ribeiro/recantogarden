import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

export function ProjectsTeaser() {
  const sample = projects.slice(0, 3);

  return (
    <section
      aria-labelledby="heading-projetos"
      className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Ambientação
            </p>
            <DemoBadge />
          </div>
          <h2
            id="heading-projetos"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Ideias de paisagismo e vasos
          </h2>
        </div>

        <ArrowButton href="/projetos" variant="outline">
          Ver referências
        </ArrowButton>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {sample.map((project) => (
          <Reveal key={project.id} organicMask>
            <Link
              href="/projetos"
              className="rg-card group block overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 94vw, 31vw"
                  className="rg-card-media object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-green">
                  {project.tagLabel}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
