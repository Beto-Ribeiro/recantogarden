import { ArrowButton } from "@/components/ui/ArrowButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 pt-8 pb-20 sm:px-6 lg:pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-4xl">
        Página não encontrada.
      </h1>
      <div className="pt-2">
        <ArrowButton href="/catalogo">Ir para o catálogo</ArrowButton>
      </div>
    </section>
  );
}
