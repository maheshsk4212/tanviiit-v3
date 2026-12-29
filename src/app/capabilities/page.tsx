import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import orbit from "@/assets/photos/hero/orbit.jpg";
import { Contact } from "@/components/home/sections";
import { PageHero, Section, SectionHeading, Steps } from "@/components/page-parts";
import { VehiclesBand } from "@/components/vehicles-band";
import { solutionPhotos } from "@/content/photos";
import { capabilitiesHero, howWeDeliver, outcomes, solutionAreas } from "@/content/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description: capabilitiesHero.supporting,
};

/**
 * The hero carries only the first sentence of the client's supporting copy.
 * The second sentence lists the disciplines, which the solution-area grid
 * below shows in full, so it stays in the content file (and the page
 * description) rather than being repeated on screen.
 */
const heroLead = capabilitiesHero.supporting.split(/(?<=\.)\s+/)[0];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        kicker="Solutions"
        title={capabilitiesHero.headline}
        lead={heroLead}
        image={orbit}
        crumbs={[{ label: "Capabilities" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#government" className="btn btn-signal max-sm:w-full">
            Discuss a requirement
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="#how-we-deliver" className="btn btn-ghost-light max-sm:w-full">
            See how we deliver
          </Link>
        </div>
      </PageHero>

      <Section>
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-12">
          <SectionHeading
            kicker="Solution areas"
            title="Eight areas, from the first line of code to the last test"
            className="lg:col-span-5"
          />
          <p className="max-w-[44rem] text-[1.0625rem] leading-[1.7] text-steel lg:col-span-7">
            {capabilitiesHero.statement}
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutionAreas.map((area) => {
            const photo = solutionPhotos[area.slug];
            return (
              <li key={area.slug}>
                {/* The whole card is the link: its title carries a stretched
                    hit area, so the link is named after the area. */}
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:-translate-y-0.5 hover:border-ink has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-federal">
                  <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="display text-[1.35rem] leading-tight">
                      <Link
                        href={`/capabilities/${area.slug}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {area.name}
                      </Link>
                    </h3>
                    <p className="mt-3 leading-relaxed text-steel">{area.description}</p>
                    <span
                      aria-hidden
                      className="mt-auto flex items-center gap-2 pt-6 text-[0.95rem] font-semibold text-federal"
                    >
                      Explore
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <VehiclesBand />

      <Section>
        <SectionHeading kicker="Outcomes" title="What the work is meant to change" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((outcome) => (
            <li key={outcome.name} className="bg-white p-8">
              <h3 className="display text-2xl">{outcome.name}</h3>
              <p className="mt-3 leading-relaxed text-steel">{outcome.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Light, so the dark closing section below stands on its own. */}
      <Section id="how-we-deliver" tone="mist" className="scroll-mt-24">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <SectionHeading
            kicker="How we deliver"
            title="Five steps, repeated for as long as the system lives"
            className="lg:col-span-5"
          />
          <Steps steps={howWeDeliver} className="lg:col-span-7" />
        </div>
      </Section>

      <Contact />
    </>
  );
}
