import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { Contact } from "@/components/home/sections";
import { PageHero, Section, SectionHeading, Steps } from "@/components/page-parts";
import { VehiclesBand } from "@/components/vehicles-band";
import { solutionPhotos } from "@/content/photos";
import { howWeDeliver, solutionAreas } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutionAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = solutionAreas.find((item) => item.slug === slug);
  return area ? { title: area.name, description: area.description } : {};
}

export default async function SolutionAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = solutionAreas.find((item) => item.slug === slug);
  if (!area) notFound();

  const photo = solutionPhotos[area.slug];
  const others = solutionAreas.filter((item) => item.slug !== area.slug);

  return (
    <>
      <PageHero
        kicker="Solution area"
        title={area.name}
        lead={area.description}
        image={photo.src}
        crumbs={[{ label: "Capabilities", href: "/capabilities" }, { label: area.name }]}
      >
        <Link href="/contact" className="btn btn-signal">
          Discuss a requirement
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </PageHero>

      <Section tone="mist">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <SectionHeading kicker={area.name} title="Capability Overview" className="lg:col-span-5" />
          <div className="max-w-[44rem] space-y-5 text-[1.0625rem] leading-[1.7] text-steel lg:col-span-7">
            {area.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading kicker="What this area covers" title="Core Services" />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {area.services.map((service) => (
            <li key={service.name} className="bg-white p-7">
              <span className="flex size-9 items-center justify-center rounded-md bg-mist">
                <Check aria-hidden className="size-5 text-ink" />
              </span>
              <h3 className="display mt-5 text-lg leading-snug">{service.name}</h3>
              <p className="mt-2 text-[0.975rem] leading-relaxed text-steel">{service.description}</p>
            </li>
          ))}
          {/* Blank cells complete the last row, so the grid lines never frame
              an empty grey block: up to two at three columns, one at two. */}
          {Array.from({ length: (3 - (area.services.length % 3)) % 3 }, (_, index) => (
            <li key={`fill-3-${index}`} aria-hidden className="hidden bg-white lg:block" />
          ))}
          {area.services.length % 2 ? <li aria-hidden className="hidden bg-white sm:block lg:hidden" /> : null}
        </ul>
      </Section>

      <VehiclesBand />

      <Section tone="ink">
        <SectionHeading kicker="How we deliver" title="The same five steps on every engagement" />
        <Steps steps={howWeDeliver} className="mt-14" />
      </Section>

      <Section tone="mist">
        <SectionHeading kicker="Capabilities" title="Other solution areas" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/capabilities/${item.slug}`}
                className="group flex h-full flex-col rounded-lg border border-line bg-white p-7 transition duration-300 hover:-translate-y-0.5 hover:border-ink"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="display text-xl leading-tight">{item.name}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-steel transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-federal"
                  />
                </span>
                <span className="mt-3 text-[0.975rem] leading-relaxed text-steel">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Contact />
    </>
  );
}
