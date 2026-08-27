import { cn } from "@/lib/cn";

export function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}) {
  const row = [...items, ...items, ...items, ...items];

  return (
    <div
      className={cn(
        "overflow-hidden border-y border-line bg-ink/45 py-3 backdrop-blur-sm",
        className,
      )}
    >
      <div
        className={cn("marquee-track flex w-max gap-8 pr-8", reverse && "reverse")}
      >
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display flex items-center gap-8 text-2xl font-extrabold tracking-tight text-paper sm:text-4xl"
          >
            {item}
            <span className="text-brand" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
