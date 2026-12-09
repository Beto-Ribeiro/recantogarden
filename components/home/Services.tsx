import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";

export function Services() {
  const { services, deliveryCities } = company.confirmed;

  return (
    <section
      aria-labelledby="heading-servicos"
      className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="rounded-[var(--radius-float)] border border-line bg-surface p-5 sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Na loja e na região
            </p>
            <h2
              id="heading-servicos"
              className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
            >
              Atendimento e serviços confirmados
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Entregas em {deliveryCities.join(", ")} e cidades próximas, com
              orientação presencial da equipe para escolher e cuidar de cada
              planta.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-[var(--radius-card)] border border-line bg-bg/65 p-4 sm:p-5"
              >
                <div>
                  <span className="font-serif text-xs font-semibold text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
