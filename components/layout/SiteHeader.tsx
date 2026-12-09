"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-3 top-3.5 z-40 sm:inset-x-6">
      <div
        className="pointer-events-auto mx-auto flex h-14 max-w-md items-center justify-between gap-3 rounded-full border border-line/85 px-4 backdrop-blur-md lg:h-[64px] lg:max-w-5xl lg:px-5"
        style={{
          backgroundColor: "var(--nav-bg)",
          boxShadow: "var(--shadow-float)",
        }}
      >
        <Link
          href="/"
          className="flex items-baseline gap-2 pl-1 text-ink"
          aria-label="Recanto Garden — Página inicial"
        >
          <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
            Recanto Garden
          </span>
          <span className="hidden text-[11px] font-medium text-muted xl:inline">
            Desde 2003
          </span>
        </Link>

        <nav
          aria-label="Navegação superior"
          className="hidden items-center gap-1 lg:flex"
        >
          {LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-medium transition-colors ${
                  active
                    ? "bg-green/14 text-green font-semibold"
                    : "text-muted hover:bg-surface-2/80 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden lg:block">
            <WhiteContactOrbitButton
              href="/contato"
              variant="accent"
              className="min-h-[42px] py-1.5 pr-12 pl-5 text-sm"
            >
              Contato
            </WhiteContactOrbitButton>
          </div>
        </div>
      </div>
    </header>
  );
}
