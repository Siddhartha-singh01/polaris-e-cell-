import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { events } from "@/lib/data";
import { cn } from "@/lib/cn";

function EventCard({
  event,
  index,
}: {
  event: (typeof events)[number];
  index: number;
}) {
  const inner = (
    <article className="overflow-hidden border border-line bg-ink-2">
      <div className="relative h-48">
        <Image
          src={event.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="img-crop"
        />
        <span
          className={cn(
            "absolute top-3 left-3 font-mono px-2 py-1 text-[10px] tracking-[0.18em] uppercase",
            event.status === "upcoming"
              ? "bg-brand text-ink"
              : "bg-ink text-mute",
          )}
        >
          {event.status}
        </span>
      </div>
      <div className="p-5">
        <p className="font-mono text-[11px] tracking-[0.16em] text-mute uppercase">
          {event.date} · {event.time}
        </p>
        <h2 className="font-display mt-2 text-2xl font-extrabold">
          {event.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-mute">{event.blurb}</p>
        <p className="mt-4 text-sm text-paper/80">{event.place}</p>
        {"href" in event && event.href ? (
          <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-brand uppercase">
            LinkedIn recap →
          </p>
        ) : null}
      </div>
    </article>
  );

  return (
    <Reveal delay={index * 0.04}>
      {"href" in event && event.href ? (
        <a href={event.href} target="_blank" rel="noopener noreferrer" data-cursor="hover">
          {inner}
        </a>
      ) : (
        inner
      )}
    </Reveal>
  );
}

export const metadata: Metadata = {
  title: "Events",
  description: "VibeCon, Demo Day, Pitch Night, Polar Summit · E-Cell Polaris.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        kicker="Events · 005"
        title="If it is not on the calendar, it is a group chat."
        lede="Upcoming drops first. Past ones so you know we actually ran them."
        image="/images/pitch-night.jpg"
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
        <div className="mt-12">
          <MagneticButton href="/join">RSVP via join form</MagneticButton>
        </div>
      </section>
    </>
  );
}
