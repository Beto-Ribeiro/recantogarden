import { CardSwap } from "@/components/bencho/CardSwap";
import { CountUpNumber } from "@/components/microkit/CountUpNumber";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";

export function BrandStorySection() {
  const { confirmed } = company;

  return (
    <section
      aria-labelledby="heading-historia"
      className="mx-auto max-w-6xl overflow-x-clip px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      {/* Bloco 1: História ornamental + CardSwap */}
      <div className="rounded-[var(--radius-float)] border border-line bg-surface p-5 sm:p-8 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Nossa história · {confirmed.tagline}
            </p>
            <h2
              id="heading-historia"
              className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl"
            >
              Mais de duas décadas cultivando pausas em meio ao verde
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {confirmed.aboutShort}
            </p>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {confirmed.mission}
            </p>

            {/* Marcos numéricos reais */}
            <dl className="grid grid-cols-3 gap-2.5 border-y border-line/80 py-5 sm:gap-3">
              <div className="min-w-0">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Fundação
                </dt>
                <dd className="mt-1 font-serif text-xl font-semibold text-ink sm:text-3xl">
                  <CountUpNumber value={2003} useGrouping={false} />
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Área física
                </dt>
                <dd className="mt-1 font-serif text-xl font-semibold text-ink sm:text-3xl">
                  <CountUpNumber value={5000} prefix="+" suffix=" m²" />
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Portas abertas
                </dt>
                <dd className="mt-1 font-serif text-xl font-semibold text-ink sm:text-3xl">
                  <CountUpNumber value={365} suffix=" d" />
                </dd>
              </div>
            </dl>

            <div className="pt-1">
              <ArrowButton href="/sobre" variant="outline">
                Conhecer o viveiro
              </ArrowButton>
            </div>
          </Reveal>

          <Reveal
            direction="scale"
            className="flex min-w-0 flex-col items-center lg:col-span-6"
          >
            <div className="relative flex h-[270px] w-full max-w-[360px] items-center justify-center overflow-hidden sm:h-[350px]">
              <div className="shrink-0 origin-center scale-[0.76] min-[400px]:scale-[0.86] sm:scale-100">
                <CardSwap />
              </div>
            </div>
            <p className="mt-2 text-center text-xs text-muted">
              Toque ou arraste a carta da frente para alternar as cenas
            </p>
          </Reveal>
        </div>

        {/* Divisor botânico ornamental */}
        <div
          aria-hidden="true"
          className="my-10 flex items-center gap-4 text-sage/70"
        >
          <span className="h-px flex-1 bg-line" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 5c-7 0-12 4-13 13 9-1 13-6 13-13Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M5 19c3-4 6-7 10-9"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="h-px flex-1 bg-line" />
        </div>

        {/* Bloco 2: Cuidado artesanal e entregas */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-green">
              Ofício de viveiro
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Da escolha do vaso à entrega na sua cidade
            </h3>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Entregas em {confirmed.deliveryCities.join(", ")} e cidades
              próximas.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {confirmed.services.map((service, idx) => (
              <Reveal
                key={service.title}
                delay={idx * 60}
                className="flex min-w-0 flex-col justify-between rounded-[var(--radius-card)] border border-line bg-bg/70 p-4 sm:p-5"
              >
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-xs font-semibold text-accent">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-3 font-serif text-lg font-semibold text-ink">
                    {service.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
