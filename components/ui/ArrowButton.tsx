import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

interface ArrowButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "inverted";
  external?: boolean;
  className?: string;
}

export function ArrowButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ArrowButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-ink border border-accent"
      : variant === "light"
        ? "bg-surface/95 text-ink border border-surface/80"
        : variant === "inverted"
          ? "bg-transparent text-accent-ink border border-accent-ink/55 hover:border-accent-ink hover:bg-accent-ink/10"
          : "bg-transparent text-ink border border-line";

  const base = `rg-arrow-btn inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[var(--radius-chip)] px-5 py-2.5 text-sm font-medium tracking-tight transition-colors ${styles} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
      >
        <span>{children}</span>
        <Icon name="arrow" size={16} className="rg-arrow-icon shrink-0" />
      </a>
    );
  }

  return (
    <Link href={href} className={base}>
      <span>{children}</span>
      <Icon name="arrow" size={16} className="rg-arrow-icon shrink-0" />
    </Link>
  );
}
