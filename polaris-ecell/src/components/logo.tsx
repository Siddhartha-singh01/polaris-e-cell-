import Image from "next/image";
import { cn } from "@/lib/cn";

export const ECELL_LOGO = "/images/ecell-logo.jpeg";

export function LogoMark({
  className,
  size = 48,
  alt = "E-Cell Polaris",
  priority = false,
}: {
  className?: string;
  size?: number;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={ECELL_LOGO}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  );
}

export function LogoWord({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark
        size={96}
        priority
        alt="E-Cell Polaris"
        className="h-12 w-12 sm:h-14 sm:w-14"
      />
      <span className="flex flex-col leading-none">
        <span className="font-mono text-[11px] tracking-[0.22em] uppercase">
          E-Cell
        </span>
        <span className="mt-1 font-mono text-[9px] tracking-[0.18em] text-mute uppercase">
          Polaris
        </span>
      </span>
    </span>
  );
}
