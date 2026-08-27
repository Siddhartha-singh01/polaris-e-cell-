import Link from "next/link";
import { Reveal } from "@/components/reveal";

export function HomeManifesto() {
  return (
    <section className="relative z-[2] mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:py-28">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
          001 · Manifesto
        </p>
        <h2 className="font-display mt-4 text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
          Break through
          <br />
          constants.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="text-lg leading-8 text-paper/85">
          IIT E-cells have heritage. We have tonight, a Discord, and students
          who already have users.
        </p>
        <p className="mt-5 text-base leading-8 text-mute">
          Polaris was not built to mass-produce engineers. It was built to
          mass-produce founders across Applied AI, Product, and Cloud. YC already showed
          up. Demo Day already happened. VibeCon already put Anthropic, Stripe
          and Razorpay in the same room. The E-cell is where that gets loud
          every week.
        </p>
        <Link
          href="/about"
          className="mt-8 inline-flex font-mono text-[11px] tracking-[0.22em] text-brand uppercase"
        >
          Read the lore →
        </Link>
      </Reveal>
    </section>
  );
}
