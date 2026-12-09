import Image from "next/image";
import Link from "next/link";
import { WhiteContactOrbitButton } from "@/components/microkit/WhiteContactOrbitButton";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";

export function Showcase3DSection() {
  const items3D = products.filter((p) => Boolean(p.model3d));

  return (
    <section
      aria-labelledby="heading-vitrine-3d"
      className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24"
    >
      <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0D0B] p-6 text-[#F5F4F0] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.4)] sm:rounded-[36px] sm:p-10 lg:p-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="text-[#d9825c]">04</span>
                <span className="text-white/55">Estúdio 360°</span>
              </div>

              <h2
                id="heading-vitrine-3d"
                className="mt-2 font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-[#F5F4F0] sm:text-5xl"
              >
                Escultura viva.
              </h2>
            </div>

            <div>
              <WhiteContactOrbitButton
                href="/catalogo?somente3d=1"
                variant="alabaster"
                iconName="arrowUpRight"
              >
                Explorar em 3D
              </WhiteContactOrbitButton>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-7">
            {items3D.map((item, idx) => (
              <Reveal
                key={item.id}
                direction="scale"
                delay={idx * 80}
                className={idx === 1 ? "rg-scroll-float" : undefined}
              >
                <Link
                  href={`/catalogo/${item.slug}`}
                  className="rg-card group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-[#141714]"
                >
                  <div className="rg-studio-stage-dark relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src={item.model3d!.poster}
                      alt={item.model3d!.alt}
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 767px) 30vw, 18vw"
                      className="rg-card-media object-contain p-2 sm:p-3"
                    />
                    <span className="absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-white/80">
                      3D
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3.5">
                    <p className="font-display text-xs font-medium leading-snug tracking-[-0.01em] text-[#F5F4F0] sm:text-sm">
                      {item.name}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
