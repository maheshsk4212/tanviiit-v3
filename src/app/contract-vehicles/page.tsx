import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import columns from "@/assets/photos/columns.jpg";
import { CopyValue } from "@/components/copy-value";
import { Contact } from "@/components/home/sections";
import { PageHero, Section, SectionHeading, Steps } from "@/components/page-parts";
import { buyerSnapshot, howToBuy, naicsCodes, vehicleProfiles, vehiclesHeading } from "@/content/site";

export const metadata: Metadata = {
  title: "Contract vehicles",
  description:
    "Tanvi IT Solutions holds two contract vehicles: NASA SEWP VI Category C (80TECH26D0642) and the GSA Multiple Award Schedule (47QTCA27D0018).",
};

/**
 * Each fact appears once on this page. Company-wide identifiers (UEI,
 * business status, appraisals, certifications) sit in the strip at the foot
 * of the header; everything that belongs to one vehicle (contract number,
 * NAICS, category) sits on that vehicle's card.
 */
const companyFacts = buyerSnapshot.filter((item) => !["NAICS", "Contract vehicles"].includes(item.term));
const cardFact = (term: string) => !["UEI", "Contract vehicle"].includes(term);
const naicsTitle = (code: string) => naicsCodes.find((naics) => naics.code === code)?.title;

export default function ContractVehiclesPage() {
  return (
    <>
      <PageHero
        kicker="Contract vehicles"
        title={vehiclesHeading.title}
        lead={vehiclesHeading.lead}
        image={columns}
        crumbs={[{ label: "Contract vehicles" }]}
        footer={
          <div>
            <h2 className="sr-only">Company identifiers</h2>
            <dl className="grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
              {companyFacts.map((item) => (
                <div
                  key={item.term}
                  className="border-white/20 py-4 pr-4 max-sm:border-b max-sm:last:border-b-0 sm:py-5 sm:max-lg:[&:nth-child(-n+2)]:border-b sm:max-lg:[&:nth-child(even)]:pl-5 sm:max-lg:[&:nth-child(odd)]:border-r lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
                >
                  <dt className="text-sm text-white/65">{item.term}</dt>
                  <dd className="mt-1 font-semibold">
                    {item.term === "UEI" ? (
                      <CopyValue value={item.detail} label="UEI" />
                    ) : (
                      item.detail.split(" · ").map((part) => (
                        <span key={part} className="block">
                          {part}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#government" className="btn btn-signal max-sm:w-full">
            Request a quote
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="#vehicles" className="btn btn-ghost-light max-sm:w-full">
            Compare both vehicles
          </Link>
        </div>
      </PageHero>

      <Section id="vehicles" className="scroll-mt-24">
        <SectionHeading kicker="Our vehicles" title="Two contract vehicles, both open to federal agencies" />
        {/* Equal cards, side by side: neither vehicle is presented as the lesser. */}
        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {vehicleProfiles.map((vehicle) => {
            const hasPage = "href" in vehicle && vehicle.href;
            return (
              <li key={vehicle.id} id={vehicle.id} className="min-w-0 scroll-mt-28">
                <article className="flex h-full flex-col rounded-lg border border-line bg-white p-7 lg:p-9">
                  <p className="text-sm font-semibold text-federal">{vehicle.kind}</p>
                  <h3 className="display mt-2 text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)]">{vehicle.name}</h3>
                  <p className="mt-4 leading-relaxed text-steel">{vehicle.summary}</p>

                  <dl className="mt-8 grid border-t border-line sm:grid-cols-2">
                    {vehicle.facts
                      .filter((fact) => cardFact(fact.term))
                      .map((fact) => (
                        <div key={fact.term} className="border-b border-line py-4 pr-4 sm:odd:border-r sm:even:pl-5 sm:last:odd:col-span-2 sm:last:odd:border-r-0">
                          <dt className="text-sm text-steel">{fact.term}</dt>
                          <dd className="mt-1 font-semibold">
                            {fact.term === "Contract number" ? (
                              <CopyValue
                                value={fact.detail}
                                label={`${vehicle.name} contract number`}
                                className="[&_button:hover]:bg-mist"
                              />
                            ) : fact.term === "NAICS" ? (
                              <>
                                {fact.detail}
                                <span className="mt-0.5 block text-sm font-normal text-steel">
                                  {naicsTitle(fact.detail)}
                                </span>
                              </>
                            ) : (
                              fact.detail
                            )}
                          </dd>
                        </div>
                      ))}
                  </dl>

                  <div className="mt-auto pt-8">
                    <Link
                      href={hasPage ? vehicle.href! : "/contact#government"}
                      className="btn btn-ink max-sm:w-full max-sm:whitespace-normal max-sm:text-center"
                    >
                      {hasPage ? `How to order on ${vehicle.name}` : `Request a ${vehicle.name} quote`}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="how-to-buy" tone="mist">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <SectionHeading
            kicker="How to buy"
            title="From requirement to award, on either vehicle"
            className="lg:col-span-5"
          />
          <Steps steps={howToBuy} className="lg:col-span-7" />
        </div>
      </Section>

      <Contact
        title="Request a quote on either vehicle"
        lead="Tell us about your requirement and which vehicle your office uses, and we will respond with next steps."
      />
    </>
  );
}
