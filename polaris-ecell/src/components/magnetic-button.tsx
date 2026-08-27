import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "brand" | "ghost" | "paper";
  className?: string;
};

const styles = {
  brand: "bg-brand text-ink",
  ghost: "border border-line bg-transparent text-paper",
  paper: "bg-paper text-ink",
};

export function MagneticButton({
  href,
  children,
  variant = "brand",
  className,
}: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-wide uppercase",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
