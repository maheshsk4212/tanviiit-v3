import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

import capitol from "@/assets/photos/hero/capitol.jpg";
import { CustomerMarquee } from "@/components/customer-marquee";
import { Contact } from "@/components/home/sections";
import { PageHero, Section, SectionHeading, TextLink } from "@/components/page-parts";
import { industryNames, sectorPhotos } from "@/content/photos";
import { customerGroups, sectorTabs } from "@/content/site";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Tanvi IT Solutions serves federal, state and local government, defense and intelligence programs, health systems and regulated commercial sectors.",
};

/**
 * NEEDS-CONTENT: per-industry summaries. The content file points each sector
 * at industry entries kept in a separate file that was not supplied, so only
 * the industry names are shown.
 *
 * Layout: an overview of the four sectors first, then one compact section
 * each. The header photograph (the Capitol) is not reused below; the
 * Government section keeps the columns.
 */
export default function WhoWeServePage() {
  const customers = customerGroups.flatMap((group) => group.customers);
  const delivered = (sector: (typeof sectorTabs)[number]) =>
    (("customers" in sector && sector.customers) || [])
      .map((name) => customers.find((customer) => customer.name === name))
      .filter((customer): customer is (typeof customers)[number] => customer !== undefined);

  return (
    <>
      <PageHero
        kicker="Who We Serve"
        title="Delivering solutions for government agencies and enterprises"
        lead="Four sectors united by a common priority: maintaining mission continuity while modernizing critical systems."
        image={capitol}
        crumbs={[{ label: "Who We Serve" }]}
      >
        <Link href="/contact" className="btn btn-signal max-sm:w-full">
          Talk to us about your sector
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </PageHero>

      <Section className="py-16 lg:py-20">
        <h2 className="sr-only">The four sectors</h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {sectorTabs.map((sector) => (
            <li key={sector.key}>
              <a
                href={`#${sector.key}`}
                className="group flex h-full flex-col rounded-lg border border-line bg-white p-4 transition sm:p-6 duration-300 hover:-translate-y-0.5 hover:border-ink"
              >
                <span className="kicker max-sm:text-xs">{sector.eyebrow}</span>
                <span className="display mt-2 text-lg leading-tight sm:text-2xl">{sector.tab}</span>
                <span
                  aria-hidden
                  className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-federal sm:pt-5 sm:text-[0.95rem]"
                >
                  See details
                  <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {sectorTabs.map((sector, index) => {
        const photo = sectorPhotos[sector.key];
        // A single tag only restates the heading, so tags show only when there are several.
        const showTags = sector.industrySlugs.length > 1;
        return (
          <Section
            key={sector.key}
            id={sector.key}
            tone={index % 2 ? "white" : "mist"}
            className="scroll-mt-20 py-16 lg:py-20"
          >
            <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
              <div
                className={`relative aspect-[16/7] overflow-hidden rounded-lg lg:col-span-5 lg:aspect-[4/3] ${index % 2 ? "lg:order-2" : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="kicker">{sector.eyebrow}</p>
                <h2 className="h-section mt-4">{sector.title}</h2>
                <p className="lead mt-5 max-w-[42rem] text-steel">{sector.lead}</p>
                {showTags ? (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${sector.tab} sectors`}>
                    {sector.industrySlugs.map((slug) => (
                      <li
                        key={slug}
                        className={`rounded-full px-4 py-2 text-[0.95rem] font-medium ${index % 2 ? "bg-mist" : "bg-white"}`}
                      >
                        {industryNames[slug] ?? slug}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {delivered(sector).length ? (
                  <div className="mt-6 flex max-w-[42rem] items-start gap-4 border-l-[3px] border-signal py-1 pl-4">
                    <p className="shrink-0 whitespace-nowrap pt-0.5 text-sm font-semibold text-steel">Delivered for</p>
                    <ul className="space-y-1">
                      {delivered(sector).map((customer) => (
                        <li key={customer.name}>
                          <span className="display text-lg">{customer.name}</span>
                          {customer.detail ? <span className="text-steel">: {customer.detail}</span> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-6">
                  <TextLink href={`/contact#${sector.key === "commercial" ? "commercial" : "government"}`}>
                    Talk to us about {sector.tab.toLowerCase()} work
                  </TextLink>
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      <Section tone="mist">
        <SectionHeading kicker="Customers" title="Organizations our teams have delivered for" />
        <div className="mt-10">
          <CustomerMarquee customers={customers} />
        </div>
      </Section>

      <Contact
        title="Talk to us about your sector"
        lead="Tell us which sector you work in and what you need, and we will respond with next steps."
      />
    </>
  );
}
