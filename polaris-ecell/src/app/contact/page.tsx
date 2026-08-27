import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { MagneticButton } from "@/components/magnetic-button";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ping E-Cell Polaris in Bengaluru.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Ping us. DMs beat PDFs."
        lede="We are in Brookfield. We answer email. We prefer people who already started."
        image="/images/bangalore-night.jpg"
      />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-24 sm:px-6 md:grid-cols-2">
        <article className="border border-line p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.24em] text-brand uppercase">
            Email
          </p>
          <a href={`mailto:${site.email}`} className="mt-3 block text-2xl text-paper">
            {site.email}
          </a>
        </article>
        <article className="border border-line p-6 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.24em] text-brand uppercase">
            Phone
          </p>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-3 block text-2xl">
            {site.phone}
          </a>
        </article>
        <article className="border border-line p-6 sm:p-8 md:col-span-2">
          <p className="font-mono text-[10px] tracking-[0.24em] text-brand uppercase">
            Campus
          </p>
          <p className="mt-3 max-w-xl text-lg leading-8">{site.address}</p>
          <div className="mt-8">
            <MagneticButton href="/join">Or just use the form</MagneticButton>
          </div>
        </article>
      </section>
    </>
  );
}
