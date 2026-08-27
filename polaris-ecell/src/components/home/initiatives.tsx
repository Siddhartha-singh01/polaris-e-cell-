import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { initiatives } from "@/lib/data";
import { cn } from "@/lib/cn";

export function HomeInitiatives() {
  return (
    <section className="relative z-[2] mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
            003 · Initiatives
          </p>
          <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            The actual product.
          </h2>
        </div>
        <Link
          href="/initiatives"
          className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase hover:text-brand"
        >
          See all →
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-6">
        {initiatives.map((item, index) => (
          <Reveal
            key={item.slug}
            delay={index * 0.04}
            className={cn(
              index === 0 ? "md:col-span-4 md:row-span-2" : "md:col-span-2",
            )}
          >
            <TiltCard className="h-full">
              <Link
                href={`/initiatives#${item.slug}`}
                data-cursor="hover"
                className="group relative block h-full min-h-56 overflow-hidden border border-line bg-ink-2"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="img-crop opacity-40 transition duration-500 group-hover:scale-110 group-hover:opacity-55"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-transparent" />
                <div className="relative flex h-full min-h-56 flex-col justify-end p-5 sm:p-6">
                  <p className="font-mono text-[10px] tracking-[0.24em] text-brand uppercase">
                    {item.kicker}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-extrabold sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-paper/75">
                    {item.blurb}
                  </p>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
