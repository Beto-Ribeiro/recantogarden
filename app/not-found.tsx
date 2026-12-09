import { ArrowButton } from "@/components/ui/ArrowButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 pt-28 pb-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        Página não encontrada
      </p>
      <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
        Este canteiro não existe por aqui.
      </h1>
      <p className="text-base leading-relaxed text-muted">
        O endereço pode ter mudado ou o item saiu do catálogo demonstrativo.
      </p>
      <div className="pt-2">
        <ArrowButton href="/catalogo">Ir para o catálogo</ArrowButton>
      </div>
    </section>
  );
}
