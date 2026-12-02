"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

type Customer = { name: string; detail: string };

/**
 * The customer names as a continuous scrolling strip, a divider after each.
 *
 * The list is drawn twice and the pair slides by exactly one copy, so the
 * loop has no seam; the second copy is hidden from screen readers. It stops
 * while hovered or focused, and has a pause button, because anything that
 * moves on its own for more than five seconds needs one (WCAG 2.2.2). For
 * visitors who ask for reduced motion it is a plain, static list.
 */
export function CustomerMarquee({ label, customers }: { label?: string; customers: Customer[] }) {
  const [paused, setPaused] = useState(false);

  const copy = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={cn("flex shrink-0 items-center", hidden && "motion-reduce:hidden")}>
      {customers.map((customer) => (
        <li key={customer.name} className="flex shrink-0 items-center" title={customer.detail || undefined}>
          <span className="display whitespace-nowrap px-8 text-xl text-ink/80 sm:px-10 sm:text-2xl">
            {customer.name}
          </span>
          <span aria-hidden className="h-7 w-px shrink-0 bg-line" />
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div className={cn("flex items-center gap-4", label ? "justify-between" : "justify-end")}>
        {label ? <p className="text-sm font-semibold text-steel">{label}</p> : null}
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play scrolling customer list" : "Pause scrolling customer list"}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-steel transition hover:bg-mist hover:text-ink motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden className="ml-0.5 size-4" /> : <Pause aria-hidden className="size-4" />}
        </button>
      </div>

      <div className="group relative mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:[mask-image:none]">
        <div
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
            "motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap",
            paused && "[animation-play-state:paused]",
          )}
        >
          {copy(false)}
          {copy(true)}
        </div>
      </div>
    </div>
  );
}
