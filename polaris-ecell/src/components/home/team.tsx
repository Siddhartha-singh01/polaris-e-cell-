import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TeamGrid } from "@/components/team-grid";

export function HomeTeam() {
  return (
    <section className="relative z-[2] border-t border-line bg-ink/40 py-20 backdrop-blur-[2px] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
              007 · People
            </p>
            <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Meet our core team.
            </h2>
          </div>
          <Link
            href="/team"
            className="font-mono text-[11px] tracking-[0.2em] text-mute uppercase hover:text-brand"
          >
            Full team →
          </Link>
        </Reveal>
        <div className="mt-12">
          <TeamGrid />
        </div>
      </div>
    </section>
  );
}
