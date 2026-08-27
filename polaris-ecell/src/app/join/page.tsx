import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { JoinForm } from "@/components/join-form";

export const metadata: Metadata = {
  title: "Join",
  description: "Apply to E-Cell Polaris, pitch a startup, mentor, or sponsor.",
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        kicker="Join · 006"
        title="Tell us what you’re building. Or who you want to become."
        lede="Founding cell, pitch, mentor, sponsor. One form. No 12-round interview cosplay."
        image="/images/texture.jpg"
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.24em] text-lime uppercase">
            What happens next
          </p>
          <ol className="mt-6 space-y-5 text-sm leading-7 text-mute">
            <li>
              <span className="text-paper">01.</span> We read it. Actually.
            </li>
            <li>
              <span className="text-paper">02.</span> If you’re joining, you get
              a 15-min vibe check — not a case round.
            </li>
            <li>
              <span className="text-paper">03.</span> If you’re pitching, we
              slot you into the next Pitch Night.
            </li>
          </ol>
        </div>
        <JoinForm />
      </section>
    </>
  );
}
