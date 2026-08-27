"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogoWord } from "@/components/logo";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/cn";

export function Nav() {
  const pathname = usePathname();
  return <NavBar key={pathname} pathname={pathname} />;
}

function NavBar({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-colors duration-300",
          scrolled || open ? "bg-ink/80 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <Link href="/" aria-label={`${site.name} home`} data-cursor="hover">
            <LogoWord />
          </Link>
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-cursor="hover"
                className={cn(
                  "font-mono text-[11px] tracking-[0.22em] uppercase transition-colors",
                  pathname === link.href
                    ? "text-brand"
                    : "text-mute hover:text-paper",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/join"
              data-cursor="hover"
              className="hidden min-h-10 items-center rounded-full bg-brand px-4 font-mono text-[11px] tracking-[0.18em] text-ink uppercase sm:inline-flex"
            >
              Join
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-line lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute top-0 left-0 h-px w-full bg-paper transition-transform",
                    open && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full bg-paper transition-transform",
                    open && "-translate-y-[5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-5 pt-24 pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <Link
                    href={link.href}
                    className="font-display block text-5xl font-extrabold tracking-tight text-paper"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/join"
                className="font-display mt-6 text-5xl font-extrabold tracking-tight text-brand"
              >
                Join
              </Link>
              <Link
                href="/contact"
                className="mt-2 font-mono text-xs tracking-[0.2em] text-mute uppercase"
              >
                Contact
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
