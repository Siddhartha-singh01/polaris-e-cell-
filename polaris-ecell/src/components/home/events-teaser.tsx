import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { events } from "@/lib/data";

export function HomeEvents() {
  const upcoming = events.filter((event) => event.status === "upcoming").slice(0, 3);

  return (
    <section className="relative z-[2] mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
          005 · Calendar
        </p>
        <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Show up.
        </h2>
      </Reveal>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {upcoming.map((event) => (
          <Link
            key={event.id}
            href="/events"
            data-cursor="hover"
            className="group grid items-center gap-4 py-6 md:grid-cols-[140px_1fr_200px]"
          >
            <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
              {event.date}
            </p>
            <div className="flex items-center gap-4">
              <div className="relative hidden h-16 w-24 overflow-hidden sm:block">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  sizes="96px"
                  className="img-crop"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold group-hover:text-brand">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-mute">{event.place}</p>
              </div>
            </div>
            <p className="font-mono text-right text-[11px] tracking-[0.2em] text-brand uppercase">
              RSVP →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
