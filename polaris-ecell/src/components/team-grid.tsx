import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { coreTeam } from "@/lib/data";

export function TeamGrid() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-8">
      {coreTeam.map((member, index) => (
        <Reveal key={member.name} delay={index * 0.04}>
          <article className="group flex flex-col items-center text-center">
            <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-full border border-line bg-ink-2 p-1 transition-transform duration-300 group-hover:scale-[1.03] group-hover:border-brand">
              <Image
                src={member.image}
                alt={`${member.name}, founding core team, E-Cell Polaris`}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                className="rounded-full object-cover"
              />
            </div>
            <h3 className="font-display mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">
              {member.name}
            </h3>
            <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-brand uppercase">
              Founding Core
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
