import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareInfo } from "@/components/catalog/CareInfo";
import { Model3D } from "@/components/catalog/Model3D";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import { categoryMap } from "@/data/categories";
import { getProductBySlug, products } from "@/data/products";
import { waLink, waProductMessage } from "@/lib/whatsapp";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Item não encontrado" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/catalogo/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} · Recanto Garden`,
      description: product.shortDescription,
      images: [product.image.src],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = categoryMap.get(product.category);

  return (
    <article className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12 lg:px-8">
      <nav aria-label="Caminho de navegação" className="mb-5 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/catalogo" className="hover:text-ink">
              Catálogo
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {category ? (
            <>
              <li>
                <Link
                  href={`/catalogo?categoria=${category.slug}`}
                  className="hover:text-ink"
                >
                  {category.label}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          ) : null}
          <li aria-current="page" className="font-medium text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-6">
          <ProductGallery
            gallery={product.gallery}
            productName={product.name}
          />
          {product.model3d ? (
            <Model3D model={product.model3d} productName={product.name} />
          ) : null}
        </div>

        <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-green">
                {category?.label ?? product.category}
              </span>
              <DemoBadge label="Item demonstrativo" />
            </div>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {product.shortDescription}
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Disponibilidade e valores
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-ink">
              {product.availabilityLabel}
            </p>
            <p className="mt-1 text-sm text-muted">
              Nossa equipe confirma tamanho das mudas, montagem em vaso e
              entrega pelo WhatsApp.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={waLink(waProductMessage(product.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-92 sm:flex-none"
              >
                <Icon name="whatsapp" size={17} />
                <span>Consultar no WhatsApp</span>
              </a>
              <ArrowButton href="/contato" variant="outline">
                Pedir orçamento
              </ArrowButton>
            </div>
          </div>

          {product.careInfo ? (
            <CareInfo
              careInfo={product.careInfo}
              note={product.careInfoNote}
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}
