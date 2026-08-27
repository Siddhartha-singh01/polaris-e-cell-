import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { signals, ycQuote } from "@/lib/data";
import { cn } from "@/lib/cn";

export function HomeSignal() {
  return (
    <section className="relative z-[2] border-y border-line bg-ink/45 py-20 backdrop-blur-[2px] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
            Already in the room
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            YC, Demo Day, VibeCon. Not a moodboard. Receipts.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 border border-brand/30 bg-ink p-6 sm:p-10">
          <p className="font-display text-2xl leading-snug font-extrabold tracking-tight text-paper sm:text-3xl">
            “{ycQuote.text}”
          </p>
          <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-brand uppercase">
            {ycQuote.name} · {ycQuote.org}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {signals.map((item, index) => (
            <Reveal key={item.href} delay={index * 0.04}>
              <TiltCard className="h-full">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="group relative flex h-full min-h-64 flex-col overflow-hidden border border-line bg-ink"
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={cn(
                      "img-crop opacity-35 transition duration-500 group-hover:scale-105 group-hover:opacity-50",
                    )}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/20" />
                  <div className="relative flex h-full flex-col justify-end p-5">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-brand uppercase">
                      {item.kicker} · {item.date}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-extrabold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-paper/75">
                      {item.blurb}
                    </p>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-mute uppercase group-hover:text-brand">
                      Open the post →
                    </p>
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
