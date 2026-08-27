import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { initiatives } from "@/lib/data";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Polar Summit, Pitch Night, Build Week, Office Hours, Founder Circles, Intern Board.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        kicker="Initiatives · 003"
        title="Not a calendar of events. A loop."
        lede="Steal the IIT skeleton. Rename it in Polaris. Run it every week until it feels inevitable."
        image="/images/summit.jpg"
      />
      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        {initiatives.map((item, index) => (
          <article
            key={item.slug}
            id={item.slug}
            className="grid scroll-mt-28 items-center gap-8 border-t border-line py-14 lg:grid-cols-2"
          >
            <Reveal className={index % 2 ? "lg:order-2" : undefined}>
              <div className="relative aspect-video overflow-hidden border border-line">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="img-crop"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-mono text-[11px] tracking-[0.24em] text-brand uppercase">
                {item.kicker} · {item.format}
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {item.title}
              </h2>
              <p className="mt-5 text-base leading-8 text-mute">{item.detail}</p>
            </Reveal>
          </article>
        ))}
        <div className="border-t border-line pt-12">
          <MagneticButton href="/join">Get in the loop</MagneticButton>
        </div>
      </div>
    </>
  );
}
