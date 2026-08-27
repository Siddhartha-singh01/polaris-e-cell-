import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { TeamGrid } from "@/components/team-grid";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the founding core team of E-Cell Polaris.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        kicker="Team · 007"
        title="Meet our core team."
        lede="Eight people. One cell. The founding core that is building E-Cell Polaris from day one."
        image="/images/founder-circle.jpg"
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <TeamGrid />
        <Reveal className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">
            Want in?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-mute">
            The core is live. The cell still has room for events, design, web,
            outreach, and community. Bring a skill. Take a seat.
          </p>
          <div className="mt-6">
            <MagneticButton href="/join">Join the cell</MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
