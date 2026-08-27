import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { startups } from "@/lib/data";

export const metadata: Metadata = {
  title: "Startups",
  description:
    "Student companies already shipping at Polaris School of Technology.",
};

export default function StartupsPage() {
  return (
    <>
      <PageHero
        kicker="Startups · 004"
        title="The directory is not a graveyard of ideas."
        lede="These are live Polaris student companies. If you are building, you belong on this wall."
        image="/images/build-week.jpg"
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {startups.map((startup, index) => (
            <Reveal key={startup.name} delay={index * 0.04}>
              <article className="flex h-full flex-col border border-line p-6">
                <div className="flex flex-wrap gap-2">
                  {startup.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-cyan uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="font-display mt-5 text-3xl font-extrabold">
                  {startup.name}
                </h2>
                <p className="mt-3 flex-1 text-base leading-7 text-mute">
                  {startup.oneLiner}
                </p>
                <p className="mt-6 text-sm text-brand">{startup.traction}</p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-mute uppercase">
                  {startup.founders} · {startup.batch}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 rounded-none border border-brand/40 bg-brand/5 p-6 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold">
            Got a company? Get on the wall.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-mute">
            Any Polaris founder from ideation to live can list. We do not need
            your CIN. We need a URL or a demo.
          </p>
          <div className="mt-6">
            <MagneticButton href="/join">List your startup</MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
