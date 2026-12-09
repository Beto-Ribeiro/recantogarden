import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

interface NextDotFillButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function NextDotFillButton({
  href,
  children,
  className = "",
}: NextDotFillButtonProps) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex min-h-[48px] cursor-pointer appearance-none items-center justify-center overflow-hidden rounded-full border border-line bg-surface px-7 py-2.5 pl-10 text-sm font-medium leading-none tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-5 z-[1] size-[9px] -translate-y-1/2 rounded-full bg-green transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[38] group-focus-visible:scale-[38] motion-reduce:transition-none"
      />
      <span className="relative z-0 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-8 group-hover:opacity-0 group-focus-visible:translate-x-8 group-focus-visible:opacity-0 motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-[2] inline-flex translate-x-8 items-center justify-center gap-2 text-accent-ink opacity-0 transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <span>{children}</span>
        <Icon name="arrow" size={16} className="shrink-0" />
      </span>
    </Link>
  );
}
