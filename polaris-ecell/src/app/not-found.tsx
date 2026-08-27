import { MagneticButton } from "@/components/magnetic-button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80dvh] flex-col justify-end px-4 pt-28 pb-16 sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.28em] text-brand uppercase">
        404 · lost in the void
      </p>
      <h1 className="font-display mt-4 max-w-3xl text-5xl leading-[0.9] font-extrabold tracking-tight sm:text-7xl">
        That page is not a north star.
      </h1>
      <p className="mt-5 max-w-md text-mute">
        The cell is that way. Home is safer than wandering.
      </p>
      <div className="mt-8">
        <MagneticButton href="/">Take me back</MagneticButton>
      </div>
    </section>
  );
}
