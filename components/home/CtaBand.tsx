import { ArrowButton } from "@/components/ui/ArrowButton";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/data/company";
import { waLink } from "@/lib/whatsapp";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-float)] border border-line bg-green p-6 text-accent-ink sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
            {company.confirmed.hours}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
            Quer consultar espécies ou montar seus vasos?
          </h2>
          <p className="mt-2 text-sm leading-relaxed opacity-90 sm:text-base">
            Fale direto com a loja pelo WhatsApp ou visite nosso espaço na{" "}
            {company.confirmed.address.street}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={waLink(
              "Olá! Gostaria de consultar disponibilidade de plantas e vasos na Recanto Garden."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-chip)] bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-92"
          >
            <Icon name="whatsapp" size={17} />
            <span>Chamar no WhatsApp</span>
          </a>
          <ArrowButton href="/contato" variant="inverted">
            Solicitar orçamento
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
