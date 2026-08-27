import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { stats } from "@/lib/data";

export function HomeStats() {
  return (
    <section className="relative z-[2] border-b border-line bg-ink/40 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.06}
            className="border-line px-5 py-10 sm:border-r sm:px-8 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0"
          >
            <p className="font-display text-4xl font-extrabold tracking-tight text-brand sm:text-5xl">
              <CountUp
                value={stat.value}
                prefix={"prefix" in stat ? stat.prefix : ""}
                suffix={stat.suffix}
              />
            </p>
            <p className="mt-3 max-w-[16ch] text-sm leading-6 text-mute">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
