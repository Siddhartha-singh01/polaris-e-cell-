import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function PageHero({
  kicker,
  title,
  lede,
  image,
}: {
  kicker: string;
  title: string;
  lede: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="img-crop opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-b from-ink/40 via-ink/70 to-ink" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.32em] text-brand uppercase">
            {kicker}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-mute sm:text-lg">
            {lede}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
