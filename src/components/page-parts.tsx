import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Parts every interior page shares, so the pages read as one site: the dark
 * page header that sits under the floating menu, the section heading, and a
 * numbered list for content that really is a sequence.
 */

type Crumb = { label: string; href?: string };

export function PageHero({
  kicker,
  title,
  lead,
  image,
  imageAlt = "",
  crumbs,
  children,
  footer,
}: {
  kicker?: string;
  title: string;
  lead?: string;
  image?: StaticImageData;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  /** Full-width content at the foot of the header, such as a fact strip. */
  footer?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink pb-16 pt-32 text-white lg:pb-24 lg:pt-40">
      {image ? (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-10 object-cover opacity-90"
          />
          {/* Dark behind the text, clear on the right, so the photograph reads
              as a picture rather than texture. Phones get an even wash. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(10_22_36/0.94)_0%,rgb(10_22_36/0.84)_38%,rgb(10_22_36/0.35)_70%,rgb(10_22_36/0.12)_100%)] max-lg:bg-ink/75"
          />
        </>
      ) : null}

      <div className="wrap">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-8 animate-rise">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden className="size-3.5" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-[56rem]">
          {kicker ? (
            <p className="kicker animate-rise" style={{ animationDelay: "80ms" }}>
              {kicker}
            </p>
          ) : null}
          <h1
            className="display mt-4 animate-rise text-[clamp(2.4rem,1.3rem+4.2vw,4.75rem)]"
            style={{ animationDelay: "160ms" }}
          >
            {title}
          </h1>
          {lead ? (
            <p
              className="lead mt-7 max-w-[46rem] animate-rise text-white/80"
              style={{ animationDelay: "280ms" }}
            >
              {lead}
            </p>
          ) : null}
          {children ? (
            <div className="mt-9 animate-rise" style={{ animationDelay: "380ms" }}>
              {children}
            </div>
          ) : null}
        </div>
        {footer ? (
          <div className="mt-14 animate-rise lg:mt-20" style={{ animationDelay: "480ms" }}>
            {footer}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: "white" | "mist" | "ink";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 lg:py-28",
        tone === "white" && "bg-white",
        tone === "mist" && "bg-mist",
        tone === "ink" && "on-dark bg-ink text-white",
        className,
      )}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  lead,
  className,
}: {
  kicker?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 className={cn("h-section", kicker && "mt-4")}>{title}</h2>
      {lead ? <p className="lead mt-6 text-steel [.on-dark_&]:text-white/75">{lead}</p> : null}
    </div>
  );
}

/**
 * A section heading with running text, laid out so neither half of the page
 * sits empty while lines stay at 65 to 75 characters:
 *
 *  - with an `aside`, the text runs down the left and the aside fills the
 *    right. Use this for longer text.
 *  - without one, the heading is on the left and the text on the right. Use
 *    this only for short text, or the space under the heading shows.
 *
 * The kicker sits above both columns, so their tops line up.
 */
export function SectionIntro({
  kicker,
  title,
  paragraphs,
  aside,
  children,
}: {
  kicker?: string;
  title: string;
  paragraphs: readonly string[];
  aside?: React.ReactNode;
  /** Shown under the text, such as a link. */
  children?: React.ReactNode;
}) {
  const [lead, ...rest] = paragraphs;

  const heading = <h2 className="h-section">{title}</h2>;
  const text = (
    <>
      <p
        className={cn(
          "lead max-w-[42rem] [.on-dark_&]:text-white/75",
          rest.length ? "text-ink" : "text-steel",
        )}
      >
        {lead}
      </p>
      {rest.length ? (
        <div className="mt-6 max-w-[35.5rem] space-y-5 text-pretty text-[1.0625rem] leading-[1.7] text-steel [.on-dark_&]:text-white/75">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
      {children}
    </>
  );

  return (
    <div>
      {kicker ? <p className="kicker mb-4">{kicker}</p> : null}
      {aside ? (
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            {heading}
            <div className="mt-6">{text}</div>
          </div>
          <div className="lg:pt-2">{aside}</div>
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-x-16 gap-y-6",
            // A long heading needs the wider column, or it stacks up in short lines.
            title.length > 60 ? "lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : "lg:grid-cols-2",
          )}
        >
          {heading}
          <div className="lg:pt-1.5">{text}</div>
        </div>
      )}
    </div>
  );
}

/**
 * A real sequence, as rows: number, step, description. Rows keep every
 * description at a readable width at any screen size, where columns
 * squeezed them to a few words per line. The list itself carries the order
 * for screen readers, so the drawn number is hidden from them.
 */
export function Steps({
  steps,
  className,
}: {
  steps: { step: string; description: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("border-b border-line [.on-dark_&]:border-white/20", className)}>
      {steps.map((item, index) => (
        <li
          key={item.step}
          className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-5 gap-y-1.5 border-t border-line py-6 sm:grid-cols-[2.75rem_minmax(0,12rem)_minmax(0,1fr)] sm:gap-x-8 [.on-dark_&]:border-white/20"
        >
          <span
            aria-hidden
            className="display flex size-10 items-center justify-center rounded-full bg-ink text-base text-white [.on-dark_&]:bg-signal [.on-dark_&]:text-ink"
          >
            {index + 1}
          </span>
          <h3 className="display pt-1.5 text-xl leading-snug">{item.step}</h3>
          <p className="col-start-2 max-w-[60ch] leading-relaxed text-steel sm:col-start-3 sm:pt-1.5 [.on-dark_&]:text-white/75">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-draw min-h-11 text-federal [.on-dark_&]:text-signal">
      {children}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}
