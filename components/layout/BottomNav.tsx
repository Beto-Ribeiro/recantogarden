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
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" }}
    >
      <div className="relative mx-auto grid max-w-md grid-cols-5 items-center rounded-full border border-white/10 bg-[#181A18]/92 p-1.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-12px)/5)] rounded-full bg-white/14 transition-transform duration-250 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        {NAV_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative z-10 flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-medium tracking-wide transition-colors ${
                isActive ? "text-[#F5F4F0]" : "text-white/55 hover:text-white/85"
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
