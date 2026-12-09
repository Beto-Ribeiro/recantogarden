import type { CareInfo as CareInfoType } from "@/lib/types";

interface CareInfoProps {
  careInfo: CareInfoType;
  note?: string;
}

export function CareInfo({ careInfo, note }: CareInfoProps) {
  const rows = [
    { label: "Luz", value: careInfo.luz },
    { label: "Rega", value: careInfo.rega },
    { label: "Porte", value: careInfo.porte },
    { label: "Ambiente", value: careInfo.ambiente },
  ];

  return (
    <section
      aria-labelledby="heading-cuidados"
      className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-5"
    >
      <h2
        id="heading-cuidados"
        className="font-serif text-lg font-semibold text-ink"
      >
        Cuidados indicativos
      </h2>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-[var(--radius-chip)] bg-bg/70 p-3"
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              {row.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className="mt-3 text-xs text-muted">{note}</p> : null}
    </section>
  );
}
