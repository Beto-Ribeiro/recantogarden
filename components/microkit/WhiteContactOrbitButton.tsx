import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

interface WhiteContactOrbitButtonProps {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  children: ReactNode;
  variant?: "light" | "accent" | "dark";
  className?: string;
  type?: "button" | "submit";
}

export function WhiteContactOrbitButton({
  href,
  external = false,
  onClick,
  children,
  variant = "light",
  className = "",
  type = "button",
}: WhiteContactOrbitButtonProps) {
  const palette =
    variant === "accent"
      ? "bg-accent text-accent-ink border border-accent/20"
      : variant === "dark"
        ? "bg-ink text-bg border border-ink/20"
        : "bg-surface text-ink border border-line shadow-sm";

  const bubbleBg =
    variant === "accent"
      ? "bg-accent-ink"
      : variant === "dark"
        ? "bg-accent"
        : "bg-green";

  const arrowHoverText =
    variant === "accent"
      ? "group-hover:text-accent group-focus-visible:text-accent"
      : "group-hover:text-accent-ink group-focus-visible:text-accent-ink";

  const classes = `group relative inline-flex min-h-[50px] cursor-pointer appearance-none items-center justify-center overflow-hidden rounded-full py-2 pr-14 pl-6 text-sm font-medium leading-none tracking-tight transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base ${palette} ${className}`;

  const inner = (
    <>
      <span className="relative z-10 transition-transform duration-[500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-x-1 motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute right-2 grid size-[36px] place-items-center rounded-full transition-colors duration-[120ms] group-hover:delay-[80ms] group-focus-visible:delay-[80ms] motion-reduce:transition-none ${arrowHoverText}`}
      >
        <span
          className={`absolute inset-0 origin-center scale-0 rounded-[inherit] transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none ${bubbleBg}`}
        />
        <Icon
          name="arrow"
          size={18}
          className="relative z-10 transition-transform duration-[500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"
        />
      </span>
    </>
  );

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
