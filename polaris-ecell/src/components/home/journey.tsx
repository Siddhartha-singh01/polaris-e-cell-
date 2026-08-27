import { Reveal } from "@/components/reveal";
import { journey } from "@/lib/data";

export function HomeJourney() {
  return (
    <section className="relative z-[2] border-y border-line bg-ink/50 py-20 backdrop-blur-[2px] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
            002 · The loop
          </p>
          <h2 className="font-display mt-4 max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Ideate. Pitch. Build. Ship. Fund.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {journey.map((step, index) => (
            <Reveal key={step.code} delay={index * 0.05}>
              <article className="group h-full border border-line bg-ink p-5 transition-colors hover:border-brand">
                <p className="font-mono text-[11px] tracking-[0.22em] text-mute">
                  {step.code}
                </p>
                <h3 className="font-display mt-6 text-2xl font-extrabold tracking-tight text-brand">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-mute">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
