"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Reveal } from "@/components/ui/Reveal";
import type { Project, ProjectTag } from "@/lib/types";

interface ProjectGridProps {
  projects: Project[];
}

const TAG_FILTERS: { id: "todos" | ProjectTag; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "residencial", label: "Residencial" },
  { id: "varanda", label: "Varanda" },
  { id: "vasos", label: "Vasos" },
  { id: "area-externa", label: "Área externa" },
];

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeTag, setActiveTag] = useState<"todos" | ProjectTag>("todos");

  const visible = useMemo(() => {
    if (activeTag === "todos") return projects;
    return projects.filter((p) => p.tag === activeTag);
  }, [projects, activeTag]);

  return (
    <div className="mt-6">
      <div
        role="group"
        aria-label="Filtrar referências por tipo"
        className="flex flex-wrap gap-2"
      >
        {TAG_FILTERS.map((tag) => (
          <Chip
            key={tag.id}
            active={activeTag === tag.id}
            onClick={() => setActiveTag(tag.id)}
          >
            {tag.label}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {visible.map((project, index) => {
          const spanClass =
            index % 5 === 0
              ? "lg:col-span-7"
              : index % 5 === 1
                ? "lg:col-span-5"
                : "lg:col-span-4";

          return (
            <Reveal
              key={project.id}
              organicMask
              className={spanClass}
            >
              <article className="rg-card flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 94vw, (max-width: 1023px) 46vw, 42vw"
                    className="rg-card-media object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <DemoBadge label={project.locationNote} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-green">
                      {project.tagLabel}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-ink">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
