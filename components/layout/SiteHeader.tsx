"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { waLink } from "@/lib/whatsapp";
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
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-ink"
          aria-label="Recanto Garden — Página inicial"
        >
          <span className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
            Recanto Garden
          </span>
          <span className="hidden text-xs font-medium text-muted sm:inline">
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
                className={`relative inline-flex min-h-[44px] items-center px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-green font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-2 left-3.5 h-0.5 rounded-full bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={waLink(
              "Olá! Visitei o site da Recanto Garden e gostaria de atendimento."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-[var(--radius-chip)] bg-green px-4 text-sm font-medium text-accent-ink transition-opacity hover:opacity-92 lg:inline-flex"
          >
            <Icon name="whatsapp" size={17} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
