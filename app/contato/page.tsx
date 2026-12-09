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
    <section className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:px-8 lg:pt-28 lg:pb-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="text-accent">04</span>
          <span className="text-muted">Atendimento</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
          Contato
        </h1>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
              Canais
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
                  <span>{confirmed.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={confirmed.phoneHref}
                  className="flex min-h-[44px] items-center gap-3 rounded-[var(--radius-chip)] border border-line bg-bg px-3.5 py-2.5 font-medium text-ink transition-colors hover:border-green"
                >
                  <Icon name="phone" size={18} className="text-green" />
                  <span>{confirmed.phoneDisplay}</span>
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
                  <span>{confirmed.channels.instagramHandle}</span>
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
                  <span>/recantogardencenter</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <h2 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
              Localização
            </h2>

            <div className="mt-3 space-y-3 text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <Icon
                  name="mapPin"
                  size={18}
                  className="mt-0.5 shrink-0 text-accent"
                />
                <div>
                  <p className="font-medium text-ink">
                    {confirmed.address.street}
                  </p>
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
              className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-line bg-bg px-5 py-2 text-sm font-medium text-ink transition-colors hover:border-green"
            >
              <span>Google Maps</span>
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface-2">
        <iframe
          src="https://www.google.com/maps?q=Rod.+Floriano+Rodrigues+Pinheiro,+701+km+9.5+Tremembe+SP+12020-000&output=embed"
          title="Mapa da Recanto Garden na SP-123"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[320px] w-full border-0 grayscale-[0.35] contrast-[1.04] sm:h-[380px]"
        />
      </div>
    </section>
  );
}
