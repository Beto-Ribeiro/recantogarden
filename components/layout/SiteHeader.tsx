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
  const isHome = pathname === "/";

  return (
    <>
      {/* Versão mobile em páginas internas: apenas a logo minimalista, sem menu superior */}
      {!isHome ? (
        <header className="px-4 pt-5 pb-1 sm:px-6 lg:hidden">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-3 text-ink"
            aria-label="Recanto Garden — Página inicial"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface font-display text-xs font-medium tracking-wider text-ink">
              RG
            </span>
            <span className="font-display text-lg font-medium tracking-[-0.02em] text-ink">
              Recanto Garden
            </span>
          </Link>
        </header>
      ) : null}

      {/* Versão desktop preservada: pílula flutuante fixa com navegação completa */}
      <header className="pointer-events-none fixed inset-x-6 top-3.5 z-40 hidden lg:block">
        <div
          className="pointer-events-auto mx-auto flex h-[64px] max-w-5xl items-center justify-between gap-3 rounded-full border border-line/85 px-5 backdrop-blur-md"
          style={{
            backgroundColor: "var(--nav-bg)",
            boxShadow: "var(--shadow-float)",
          }}
        >
          <Link
            href="/"
            className="flex items-center gap-3 pl-1 text-ink"
            aria-label="Recanto Garden — Página inicial"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface font-display text-xs font-medium tracking-wider text-ink">
              RG
            </span>
            <span className="flex items-baseline gap-2">
              <span className="font-display text-xl font-medium tracking-[-0.02em]">
                Recanto Garden
              </span>
              <span className="hidden text-[11px] font-medium text-muted xl:inline">
                Desde 2003
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navegação superior"
            className="flex items-center gap-1"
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
            <WhiteContactOrbitButton
              href="/contato"
              variant="accent"
              className="min-h-[42px] py-1.5 pr-12 pl-5 text-sm"
            >
              Contato
            </WhiteContactOrbitButton>
          </div>
        </div>
      </header>
    </>
  );
}
