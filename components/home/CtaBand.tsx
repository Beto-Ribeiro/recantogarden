import { ArrowButton } from "@/components/ui/ArrowButton";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/data/company";
import { waLink } from "@/lib/whatsapp";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-float)] border border-white/10 bg-[#0B0D0B] p-6 text-[#F5F4F0] sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
            {company.confirmed.hours}
          </p>
          <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] sm:text-4xl">
            Monte seu jardim com nossa equipe.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={waLink(
              "Olá! Gostaria de consultar disponibilidade de plantas e vasos na Recanto Garden."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F3F2EE] px-6 py-2.5 text-sm font-medium text-[#0A0B0A] transition-opacity hover:opacity-92"
          >
            <Icon name="whatsapp" size={17} />
            <span>WhatsApp</span>
          </a>
          <ArrowButton href="/contato" variant="inverted">
            Orçamento
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
