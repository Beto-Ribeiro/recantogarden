import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";

const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Rod.+Floriano+Rodrigues+Pinheiro,+701+km+9.5+Tremembe+SP+12020-000&output=embed";

export function VisitMapSection() {
  const { confirmed } = company;

  return (
    <section
      aria-labelledby="heading-mapa"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal className="overflow-hidden rounded-[var(--radius-float)] border border-line bg-surface">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-green">
                Como chegar
              </p>
              <h2
                id="heading-mapa"
                className="font-serif text-3xl font-semibold text-ink"
              >
                Visite o viveiro na SP-123
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Espaço aberto todos os dias na estrada para Campos do Jordão,
                com estacionamento próprio e equipe para orientar sua escolha.
              </p>

              <div className="space-y-2.5 pt-2 text-sm text-ink">
                <p className="flex items-start gap-2.5">
                  <Icon
                    name="mapPin"
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>
                    {confirmed.address.street} · {confirmed.address.cityState} ·
                    CEP {confirmed.address.postalCode}
                  </span>
                </p>
                <p className="flex items-center gap-2.5 text-muted">
                  <Icon
                    name="clock"
                    size={18}
                    className="shrink-0 text-green"
                  />
                  <span>{confirmed.hours}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <WhiteContactOrbitButton
                href={confirmed.address.mapsUrl}
                external
                variant="accent"
              >
                Traçar rota
              </WhiteContactOrbitButton>
              <ArrowButton href="/contato" variant="outline">
                Canais de atendimento
              </ArrowButton>
            </div>
          </div>

          <div className="relative min-h-[300px] border-t border-line bg-surface-2 lg:col-span-7 lg:min-h-[380px] lg:border-t-0 lg:border-l">
            <iframe
              src={MAPS_EMBED_URL}
              title="Mapa de localização da Recanto Garden na Rodovia Floriano Rodrigues Pinheiro, km 9,5"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
