interface DemoBadgeProps {
  label?: string;
  className?: string;
}

export function DemoBadge({
  label = "Exemplo ilustrativo",
  className = "",
}: DemoBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-chip)] border border-line bg-surface-2/95 px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted ${className}`}
    >
      {label}
    </span>
  );
}
