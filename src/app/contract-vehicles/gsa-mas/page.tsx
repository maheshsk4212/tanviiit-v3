import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from "lucide-react";

import capitol from "@/assets/photos/capitol.jpg";
import { CopyValue } from "@/components/copy-value";
import { Contact } from "@/components/home/sections";
import { PageHero, Section, SectionHeading } from "@/components/page-parts";
import { gsaMas, vehicleProfiles } from "@/content/site";

export const metadata: Metadata = {
  title: "GSA MAS",
  description:
    "Tanvi IT Solutions holds GSA Multiple Award Schedule contract 47QTCA27D0018, with SINs 54151S and 541611 in the Small Business MAS 8(a) Pool. Contract details, service offerings and how to request a quote.",
};

const copyable = new Set(["Contract number", "UEI"]);
const vehicle = vehicleProfiles.find((item) => item.id === "gsa-mas")!;

export default function GsaMasPage() {
  const { contact, eLibrary } = gsaMas;

  return (
    <>
      <PageHero
        kicker="Contract 47QTCA27D0018"
        title="GSA Multiple Award Schedule (MAS)"
        lead={vehicle.summary}
        image={capitol}
        crumbs={[{ label: "Contract vehicles", href: "/contract-vehicles" }, { label: "GSA MAS" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#quotes" className="btn btn-signal max-sm:w-full">
            Request a quote
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={eLibrary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light max-sm:w-full"
          >
            View on GSA eLibrary
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading kicker="About the contract" title="Our GSA schedule" />
            <p className="mt-8 text-[1.0625rem] leading-[1.75] text-steel">{vehicle.summary}</p>
            <p className="mt-5 text-[1.0625rem] leading-[1.75] text-steel">
              Tanvi IT holds two Special Item Numbers (SINs) on the schedule, covering IT professional
              services and management consulting, and is in the Small Business MAS 8(a) Pool.
            </p>
          </div>
          <div className="lg:col-span-6">
            <h2 className="display border-b border-ink pb-4 text-2xl">Contract details</h2>
            <dl>
              {gsaMas.contract.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4"
                >
                  <dt className="text-[0.95rem] text-steel">{item.term}</dt>
                  <dd className="font-semibold sm:text-right">
                    {copyable.has(item.term) ? (
                      <CopyValue value={item.detail} label={item.term} className="[&_button:hover]:bg-mist" />
                    ) : (
                      item.detail
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="sins" tone="mist">
        <SectionHeading kicker="Awarded SINs" title="What agencies can order" />
        <ul className="mt-14 grid gap-6 lg:grid-cols-2">
          {gsaMas.sins.map((sin) => (
            <li key={sin.code} className="flex flex-col rounded-lg border border-line bg-white p-7 lg:p-9">
              <p className="text-sm font-semibold text-federal">
                SIN {sin.code}
                {sin.naics ? <span className="font-normal text-steel"> · NAICS {sin.naics}</span> : null}
              </p>
              <h3 className="display mt-2 text-[clamp(1.3rem,1.1rem+0.7vw,1.65rem)] leading-tight">
                {sin.title}
              </h3>
              <p className="mt-6 text-sm font-semibold text-steel">Service offerings</p>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {sin.offerings.map((offering) => (
                  <li key={offering} className="flex gap-3 border-t border-line py-3 leading-snug">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-deep" />
                    {offering}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="quotes">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading kicker="Ordering" title="How agencies can request quotes" />
            <p className="mt-8 text-[1.0625rem] leading-[1.75] text-steel">{gsaMas.quotes}</p>

            <h3 className="display mt-12 text-xl">GSA eLibrary reference</h3>
            <a
              href={eLibrary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw mt-3 text-federal"
            >
              {eLibrary.label}
              <ArrowUpRight aria-hidden className="size-4 shrink-0" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg bg-ink p-7 text-white lg:p-9">
              <p className="text-sm font-semibold text-signal">Contact for GSA-related inquiries</p>
              <p className="display mt-2 text-2xl">{contact.name}</p>
              <p className="mt-1 text-sm text-white/70">{contact.role}</p>
              <p className="mt-5 flex flex-col text-[1.0625rem]">
                <a
                  href={`tel:+1${contact.phone.replace(/\D/g, "")}`}
                  className="flex min-h-11 items-center gap-3 hover:text-signal"
                >
                  <Phone aria-hidden className="size-4 text-signal" />
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 hover:text-signal">
                  <Mail aria-hidden className="size-4 text-signal" />
                  {contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Contact
        title="Request a GSA MAS quote"
        lead="Tell us about your requirement, and we will respond with next steps."
      />
    </>
  );
}
