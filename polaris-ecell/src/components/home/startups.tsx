import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { startups } from "@/lib/data";

export function HomeStartups() {
  return (
    <section className="relative z-[2] border-y border-line bg-ink/40 py-20 backdrop-blur-[2px] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] text-lime uppercase">
              004 · Already shipping
            </p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Campus startups. Not case studies.
            </h2>
          </div>
          <Link
            href="/startups"
            className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase hover:text-lime"
          >
            Directory →
          </Link>
        </Reveal>

        <div className="mt-10 flex snap-x gap-4 overflow-x-auto pb-4">
          {startups.map((startup) => (
            <article
              key={startup.name}
              className="w-[85vw] shrink-0 snap-start border border-line bg-ink-2 p-6 sm:w-[380px]"
            >
              <div className="flex gap-2">
                {startup.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display mt-4 text-2xl font-extrabold">
                {startup.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-mute">
                {startup.oneLiner}
              </p>
              <p className="mt-6 text-sm text-lime">{startup.traction}</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-mute uppercase">
                {startup.founders} · {startup.batch}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
