import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/reveal";

export function HomeJoinCta() {
  return (
    <section className="relative z-[2] overflow-hidden border-t border-line bg-ink/35">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,245,66,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-32">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
            006 · Apply
          </p>
          <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            If you already have a tab open for the idea, you are late.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base text-mute">
            Join the founding cell, pitch a startup, or mentor a year-1 founder.
            We reply like humans.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton href="/join">Join the founding cell</MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Talk to us
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
