"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { ProductCard } from "./ProductCard";
import type { Category, Product } from "@/lib/types";

interface CatalogBrowserProps {
  products: Product[];
  categories: Category[];
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

export function CatalogBrowser({
  products,
  categories,
}: CatalogBrowserProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedCategory = searchParams.get("categoria") ?? "todas";
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");

  function syncUrl(nextCat: string, nextQuery: string) {
    const params = new URLSearchParams();
    if (nextCat && nextCat !== "todas") params.set("categoria", nextCat);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function handleCategoryChange(slug: string) {
    syncUrl(slug, query);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    syncUrl(selectedCategory, next);
  }

  function clearFilters() {
    setQuery("");
    router.replace(pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const nq = normalize(query);
    return products.filter((item) => {
      if (selectedCategory !== "todas" && item.category !== selectedCategory) {
        return false;
      }
      if (!nq) return true;
      const haystack = normalize(
        `${item.name} ${item.shortDescription} ${item.category}`
      );
      return haystack.includes(nq);
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="mt-6 lg:grid lg:grid-cols-[260px_1fr] lg:items-start lg:gap-8">
      <aside
        aria-label="Busca e filtros do catálogo"
        className="space-y-4 lg:sticky lg:top-24"
      >
        <div>
          <label
            htmlFor="catalog-search"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Buscar por nome ou palavra
          </label>
          <div className="relative">
            <Icon
              name="search"
              size={17}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
            />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Ex.: antúrio, vaso, palmeira..."
              className="min-h-[44px] w-full rounded-[var(--radius-chip)] border border-line bg-surface py-2 pr-10 pl-10 text-sm text-ink placeholder:text-muted/80 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Limpar texto da busca"
                className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-muted hover:text-ink cursor-pointer"
              >
                <Icon name="close" size={16} />
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Categorias
          </p>
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <Chip
              active={selectedCategory === "todas"}
              onClick={() => handleCategoryChange("todas")}
            >
              Todas
            </Chip>
            {categories.map((cat) => (
              <Chip
                key={cat.slug}
                active={selectedCategory === cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
              >
                {cat.label}
              </Chip>
            ))}
          </div>
        </div>
      </aside>

      <div className="mt-5 lg:mt-0">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-sm text-muted">
            {filtered.length === 0
              ? "Nenhum item encontrado para os filtros atuais."
              : filtered.length === 1
                ? "1 item exibido"
                : `${filtered.length} itens exibidos`}
          </p>

          {filtered.length > 0 &&
          (selectedCategory !== "todas" || query.trim() !== "") ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline cursor-pointer"
            >
              Limpar filtros
            </button>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-8 text-center">
            <p className="font-serif text-xl font-semibold text-ink">
              Nenhum item encontrado
            </p>
            <p className="mt-2 text-sm text-muted">
              Tente outro termo ou limpe os filtros para ver todo o catálogo
              demonstrativo.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-[var(--radius-chip)] bg-accent px-5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-92 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
