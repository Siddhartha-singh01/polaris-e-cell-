import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { navLinks, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark
              size={160}
              alt="E-Cell Polaris"
              className="h-16 w-16 sm:h-20 sm:w-20"
            />
            <p className="font-mono text-xs tracking-[0.22em] uppercase">
              {site.name}
            </p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-mute">
            The founder club of a Gen Z engineering college. We start companies
            before convocation. Bengaluru.
          </p>
          <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-brand uppercase">
            {site.email}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-mute uppercase">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-paper/90 hover:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/join" className="text-sm text-brand">
                Join the cell
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-paper/90 hover:text-brand">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-[0.28em] text-mute uppercase">
            IRL
          </p>
          <p className="mt-4 text-sm leading-7 text-mute">{site.address}</p>
          <p className="mt-3 text-sm text-paper">{site.phone}</p>
          <div className="mt-5 flex gap-4 font-mono text-[11px] tracking-[0.18em] uppercase">
            <a href={site.instagram} className="hover:text-brand">
              IG
            </a>
            <a href={site.linkedin} className="hover:text-brand">
              LinkedIn
            </a>
            <a href={site.collegeUrl} className="hover:text-brand">
              Campus
            </a>
          </div>
        </div>
      </div>
      <p className="font-display pointer-events-none select-none px-2 text-center text-[18vw] leading-[0.8] font-extrabold tracking-tighter text-paper/[0.05]">
        NORTHSTAR
      </p>
      <div className="flex flex-col gap-2 border-t border-line px-4 py-4 font-mono text-[10px] tracking-[0.18em] text-mute uppercase sm:flex-row sm:justify-between sm:px-6">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Polaris School of Technology · BLR</span>
      </div>
    </footer>
  );
}
