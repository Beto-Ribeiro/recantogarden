import Link from "next/link";
import { company } from "@/data/company";
import { Icon } from "@/components/ui/Icon";
import { waLink } from "@/lib/whatsapp";

export function Footer() {
  const { confirmed } = company;

  return (
    <footer className="border-t border-line bg-surface-2/60 pb-[calc(88px+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-serif text-lg font-semibold text-ink">
            {confirmed.name}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {confirmed.tagline}. Flores, plantas, vasos e artigos de jardinagem
            na estrada para Campos do Jordão.
          </p>
          <p className="mt-3 text-xs text-muted">
            MVP demonstrativo em validação · marca tipográfica provisória.
          </p>
        </div>

        <div className="space-y-2 text-sm text-ink">
          <p className="font-semibold text-ink">Visite ou fale com a loja</p>
          <p className="text-muted">{confirmed.address.fullLine}</p>
          <p className="text-muted">Horário: {confirmed.hours}</p>
          <div className="flex flex-wrap gap-4 pt-1">
            <a
              href={confirmed.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-green underline-offset-4 hover:underline"
            >
              <Icon name="phone" size={16} />
              <span>{confirmed.phoneDisplay}</span>
            </a>
            <a
              href={waLink("Olá! Gostaria de falar com a Recanto Garden.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              <Icon name="whatsapp" size={16} />
              <span>{confirmed.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold text-ink">Navegação</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-muted">
              <li>
                <Link href="/catalogo" className="inline-flex min-h-[44px] items-center hover:text-ink">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/projetos" className="inline-flex min-h-[44px] items-center hover:text-ink">
                  Projetos
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="inline-flex min-h-[44px] items-center hover:text-ink">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="inline-flex min-h-[44px] items-center hover:text-ink">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={confirmed.channels.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Recanto Garden"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-chip)] border border-line bg-surface text-ink transition-colors hover:border-green"
            >
              <Icon name="instagram" size={18} />
            </a>
            <a
              href={confirmed.channels.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Recanto Garden"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-chip)] border border-line bg-surface text-ink transition-colors hover:border-green"
            >
              <Icon name="facebook" size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
