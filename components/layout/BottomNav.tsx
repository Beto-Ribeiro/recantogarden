"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";

const NAV_ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Início", icon: "home" },
  { href: "/catalogo", label: "Catálogo", icon: "grid" },
  { href: "/projetos", label: "Projetos", icon: "layers" },
  { href: "/sobre", label: "Sobre", icon: "leaf" },
  { href: "/contato", label: "Contato", icon: "phone" },
];

export function BottomNav() {
  const pathname = usePathname();

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )
  );

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-3 z-50 lg:hidden"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 10px)" }}
    >
      <div
        className="relative mx-auto grid max-w-md grid-cols-5 items-center rounded-[var(--radius-float)] border border-line/90 p-1.5 backdrop-blur-md"
        style={{
          backgroundColor: "var(--nav-bg)",
          boxShadow: "var(--shadow-float)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/5)] rounded-[14px] bg-green/12 transition-transform duration-250 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        {NAV_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative z-10 flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[14px] px-1 text-[11px] font-medium transition-colors ${
                isActive ? "text-green font-semibold" : "text-muted hover:text-ink"
              }`}
            >
              <Icon name={item.icon} size={19} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
