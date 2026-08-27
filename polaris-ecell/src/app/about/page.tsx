import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import Image from "next/image";
import { ECELL_LOGO } from "@/components/logo";
import { ecosystem, tracks } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "E-Cell Polaris is the founder club of Polaris School of Technology — a Gen Z engineering college in Bengaluru.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About · 001"
        title="Built for people who ship before they graduate."
        lede="Polaris is a new-age CS college in Brookfield, Bengaluru. The E-cell is the streetwear drop of that brand: louder, later, more founder."
        image="/images/bangalore-night.jpg"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <Image
            src={ECELL_LOGO}
            alt="E-Cell Polaris seal — Break through constants"
            width={420}
            height={420}
            className="mx-auto w-56 rounded-full sm:w-72"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Why an E-cell here, specifically.
          </h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-mute">
            <p>
              Most college E-cells try to look like IIT Bombay with a smaller
              budget. We will not. Polaris already interned students across 12
              countries in year one. The campus already hosts operators from
              Blume, Sequoia-orbit, GrowthSchool. Students already have users.
            </p>
            <p>
              The gap is not “awareness of entrepreneurship.” The gap is a
              room, a cadence, and a brand that feels like this campus — Gen Z,
              product-native, allergic to brochure copy.
            </p>
            <p>
              So the cell exists to do three things: make pitching normal, make
              shipping public, and put first-years in front of people who can
              actually help.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-ink-2/50">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          {tracks.map((track) => (
            <Reveal
              key={track}
              className="border-line px-6 py-12 md:border-r md:last:border-r-0"
            >
              <p className="font-mono text-[10px] tracking-[0.24em] text-lime uppercase">
                Track
              </p>
              <h3 className="font-display mt-3 text-2xl font-extrabold">
                {track}
              </h3>
              <p className="mt-3 text-sm leading-6 text-mute">
                Founder energy is not a side quest. It is the curriculum’s
                after-hours.
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-lime uppercase">
            Already in the building
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            The campus already puts you in rooms. We make that a habit.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystem.map((person) => (
            <article key={person.name} className="border border-line p-5">
              <p className="font-display text-xl font-extrabold">{person.name}</p>
              <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-mute uppercase">
                {person.org}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-mute">
          Names from the public Polaris campus orbit — not a claim that they run
          the cell. The point: you do not need to wait for an IIT alumni
          network to get in the room.
        </p>
        <div className="mt-10">
          <MagneticButton href="/join">Join the founding cell</MagneticButton>
        </div>
      </section>
    </>
  );
}
