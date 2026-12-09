import type { ButtonHTMLAttributes } from "react";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({
  active = false,
  className = "",
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={`inline-flex min-h-[44px] shrink-0 items-center rounded-[var(--radius-chip)] border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
        active
          ? "border-green bg-green text-accent-ink"
          : "border-line bg-surface text-ink hover:border-green/60 hover:bg-surface-2"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
