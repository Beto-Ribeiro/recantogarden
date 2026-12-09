import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/data/company";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "WhatsApp, telefone, redes sociais, horário de funcionamento e endereço da Recanto Garden na SP-123.",
  alternates: {
    canonical: "/contato",
  },
};

export default function ContatoPage() {
  const { confirmed } = company;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Atendimento direto
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Fale com a Recanto Garden
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Atendemos todos os dias na estrada para Campos do Jordão e tiramos
          dúvidas de estoque, entrega e montagem pelo WhatsApp ou telefone.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <h2 className="font-serif text-lg font-semibold text-ink">
              Canais confirmados
            </h2>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={waLink(
                    "Olá! Gostaria de falar com o atendimento da Recanto Garden."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-[var(--radius-chip)] border border-line bg-bg px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-accent"
                >
                  <Icon name="whatsapp" size={18} className="text-accent" />
                  <span>WhatsApp: {confirmed.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={confirmed.phoneHref}
                  className="flex min-h-[44px] items-center gap-3 rounded-[var(--radius-chip)] border border-line bg-bg px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-green"
                >
                  <Icon name="phone" size={18} className="text-green" />
                  <span>Telefone: {confirmed.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={confirmed.channels.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-[var(--radius-chip)] border border-line bg-bg px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-green"
                >
                  <Icon name="instagram" size={18} className="text-green" />
                  <span>Instagram: {confirmed.channels.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={confirmed.channels.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-[var(--radius-chip)] border border-line bg-bg px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-green"
                >
                  <Icon name="facebook" size={18} className="text-green" />
                  <span>Facebook: /recantogardencenter</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <h2 className="font-serif text-lg font-semibold text-ink">
              Endereço e horário
            </h2>

            <div className="mt-3 space-y-3 text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <Icon name="mapPin" size={18} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-ink">
                    {confirmed.address.street}
                  </p>
                  <p>{confirmed.address.landmark}</p>
                  <p>
                    {confirmed.address.cityState} · CEP{" "}
                    {confirmed.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Icon name="clock" size={18} className="shrink-0 text-green" />
                <p>{confirmed.hours}</p>
              </div>
            </div>

            <a
              href={confirmed.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-chip)] border border-line bg-bg px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-green"
            >
              <span>Abrir no Google Maps</span>
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
