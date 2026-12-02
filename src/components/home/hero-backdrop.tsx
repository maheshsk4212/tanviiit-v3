"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EyeOff, Images, Pause, Play } from "lucide-react";

import earthNight from "@/assets/photos/earth.jpg";
import capitol from "@/assets/photos/hero/capitol.jpg";
import earthCrescent from "@/assets/photos/hero/earth-crescent.jpg";
import liftoffPad from "@/assets/photos/hero/liftoff-pad.jpg";
import nightArc from "@/assets/photos/hero/night-arc.jpg";
import orbit from "@/assets/photos/hero/orbit.jpg";
import blockchainPoster from "@/assets/photos/hero/video-blockchain-network.jpg";
import dataFlowPoster from "@/assets/photos/hero/video-data-flow.jpg";
import corridorPoster from "@/assets/photos/hero/video-digital-corridor.jpg";
import duskArc from "@/assets/photos/launch.jpg";
import { cn } from "@/lib/utils";

/**
 * The hero background, with the candidates under review: seven photographs
 * and three looping videos.
 *
 * REVIEW ONLY: the picker exists so the client can compare them in place.
 * Once one is chosen, set `DEFAULT_HERO` to its id and remove <HeroPicker />.
 * Keep the other options as backups unless told otherwise.
 *
 * `scrim` is how much of the left the type needs darkened: a bright daylight
 * picture needs a strong one, one that is already dark on the left needs
 * almost none, which keeps it sharp.
 */
type HeroOption = {
  id: string;
  name: string;
  /** The photograph; for a video, its still frame, shown while it loads. */
  src: StaticImageData;
  alt: string;
  /** object-position, so the subject stays clear of the headline. */
  position: string;
  /** Mirrored left to right, to move the subject to the right of the type. */
  mirrored?: boolean;
  scrim: "strong" | "medium" | "light";
  /** A looping background video in /public, without the base path. */
  video?: string;
};

// Option 8, the Data Flow video, chosen on 2 Dec 2026. The other options stay as backups.
export const DEFAULT_HERO = "video-data-flow";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const heroOptions: HeroOption[] = [
  {
    id: "liftoff",
    name: "Liftoff",
    src: liftoffPad,
    alt: "A rocket lifting off its pad in daylight, exhaust clouds rolling across the ground",
    position: "70% 62%",
    scrim: "strong",
  },
  {
    id: "night-arc",
    name: "Night arc",
    src: nightArc,
    alt: "A rocket's long-exposure trail arcing through a starry night sky over water",
    position: "50% 60%",
    mirrored: true,
    scrim: "light",
  },
  {
    id: "crescent",
    name: "Earth crescent",
    src: earthCrescent,
    alt: "A sunlit crescent of the Earth against the black of space",
    position: "62% 50%",
    scrim: "light",
  },
  {
    id: "orbit",
    name: "From orbit",
    src: orbit,
    alt: "The Earth's oceans and clouds seen from orbit, with part of a spacecraft in frame",
    position: "70% 30%",
    scrim: "strong",
  },
  {
    id: "city-lights",
    name: "City lights",
    src: earthNight,
    alt: "City lights across the Earth at night, seen from orbit",
    position: "50% 40%",
    scrim: "medium",
  },
  {
    id: "capitol",
    name: "U.S. Capitol",
    src: capitol,
    alt: "The United States Capitol dome under a blue sky",
    position: "50% 30%",
    scrim: "strong",
  },
  {
    id: "dusk-arc",
    name: "Dusk arc (previous)",
    src: duskArc,
    alt: "A rocket's long-exposure trail arcing over the coast at dusk",
    position: "72% 50%",
    scrim: "strong",
  },
  // Videos from Pixabay (free for commercial use, no credit required).
  {
    id: "video-data-flow",
    name: "Data Flow (video)",
    src: dataFlowPoster,
    alt: "Streams of digital data flowing through a network",
    position: "50% 50%",
    scrim: "strong",
    video: "/videos/hero/data-flow.mp4",
  },
  {
    id: "video-digital-corridor",
    name: "Digital Corridor (video)",
    src: corridorPoster,
    alt: "Moving through a corridor of glowing digital network lines",
    position: "50% 50%",
    scrim: "strong",
    video: "/videos/hero/digital-corridor.mp4",
  },
  {
    id: "video-blockchain",
    name: "Blockchain & Infrastructure (video)",
    src: blockchainPoster,
    alt: "Connected blocks of a digital network infrastructure",
    position: "50% 50%",
    scrim: "strong",
    video: "/videos/hero/blockchain-network.mp4",
  },
];

const scrims: Record<HeroOption["scrim"], string> = {
  strong:
    "bg-[linear-gradient(90deg,rgb(10_22_36/0.9)_0%,rgb(10_22_36/0.74)_30%,rgb(10_22_36/0.22)_56%,rgb(10_22_36/0)_72%)] max-lg:bg-[linear-gradient(180deg,rgb(10_22_36/0.62)_0%,rgb(10_22_36/0.8)_100%)]",
  medium:
    "bg-[linear-gradient(90deg,rgb(10_22_36/0.78)_0%,rgb(10_22_36/0.5)_32%,rgb(10_22_36/0.1)_56%,rgb(10_22_36/0)_70%)] max-lg:bg-[linear-gradient(180deg,rgb(10_22_36/0.45)_0%,rgb(10_22_36/0.7)_100%)]",
  light:
    "bg-[linear-gradient(90deg,rgb(10_22_36/0.55)_0%,rgb(10_22_36/0.25)_34%,rgb(10_22_36/0)_56%)] max-lg:bg-[linear-gradient(180deg,rgb(10_22_36/0.35)_0%,rgb(10_22_36/0.6)_100%)]",
};

const VIDEO_ID = "hero-video";

/* The choice lives in the address (#hero=night-arc), so a link can be shared. */
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
function readHash() {
  return window.location.hash;
}
function useHeroChoice() {
  const hash = useSyncExternalStore(subscribe, readHash, () => "");
  const id = hash.match(/hero=([a-z-]+)/)?.[1];
  return heroOptions.find((option) => option.id === id) ?? heroOptions.find((option) => option.id === DEFAULT_HERO)!;
}

export function HeroBackdrop() {
  const choice = useHeroChoice();

  return (
    <div className="absolute inset-0 -z-10">
      {choice.video ? (
        <HeroVideo key={choice.id} option={choice} />
      ) : (
        <Image
          key={choice.id}
          src={choice.src}
          alt={choice.alt}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          quality={85}
          style={{ objectPosition: choice.position }}
          className={cn(
            "object-cover",
            choice.mirrored ? "-scale-x-100" : "animate-settle motion-reduce:animate-none",
          )}
        />
      )}
      <div aria-hidden className={cn("absolute inset-0", scrims[choice.scrim])} />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink via-ink/80 to-transparent"
      />
    </div>
  );
}

/**
 * A muted, looping background video. It starts on its own unless the visitor
 * has asked for reduced motion, in which case the still frame stays and the
 * play button starts it.
 */
function HeroVideo({ option }: { option: HeroOption }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Set here as well as in the markup: browsers only autoplay muted video.
    video.muted = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.play().catch(() => {
        // Autoplay refused (a power saver, say): the still frame stays.
      });
    }
  }, []);

  return (
    <video
      ref={ref}
      id={VIDEO_ID}
      muted
      loop
      playsInline
      preload="auto"
      poster={option.src.src}
      aria-label={option.alt}
      style={{ objectPosition: option.position }}
      className="absolute inset-0 size-full object-cover"
    >
      <source src={`${BASE_PATH}${option.video}`} type="video/mp4" />
    </video>
  );
}

/**
 * Pause and play for the hero video. Anything that moves on its own for more
 * than five seconds needs one (WCAG 2.2.2), and it matters for Section 508.
 * Renders nothing when the hero is a photograph.
 */
export function HeroVideoControl() {
  const choice = useHeroChoice();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!choice.video) return;
    const video = document.getElementById(VIDEO_ID) as HTMLVideoElement | null;
    if (!video) return;
    const sync = () => setPlaying(!video.paused);
    sync();
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
    };
  }, [choice]);

  if (!choice.video) return null;

  function toggle() {
    const video = document.getElementById(VIDEO_ID) as HTMLVideoElement | null;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause background video" : "Play background video"}
      className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-ink/50 text-white backdrop-blur-md transition hover:border-white/60 hover:bg-ink/70"
    >
      {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="ml-0.5 size-4" />}
    </button>
  );
}

/** REVIEW ONLY. Remove once a hero is chosen. */
export function HeroPicker() {
  const choice = useHeroChoice();
  const [hidden, setHidden] = useState(false);
  // Keep keyboard focus on the button that replaces the one just pressed.
  const toggle = (next: boolean) => {
    setHidden(next);
    requestAnimationFrame(() =>
      document.querySelector<HTMLButtonElement>(next ? "[data-hero-options-show]" : "[data-hero-options-hide]")?.focus(),
    );
  };
  const groups = [
    { label: "Photos", options: heroOptions.filter((option) => !option.video) },
    { label: "Videos", options: heroOptions.filter((option) => option.video) },
  ];

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => toggle(false)}
        data-hero-options-show
        aria-expanded={false}
        aria-controls="hero-options"
        className="fixed bottom-3 right-3 z-40 flex min-h-11 items-center gap-2 rounded-full border border-line bg-white py-2 pl-3 pr-4 text-sm font-semibold text-ink shadow-[0_18px_40px_-12px_rgb(10_22_36/0.55)] transition hover:-translate-y-0.5 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:hover:-translate-y-[calc(50%+2px)]"
      >
        <Images aria-hidden className="size-4 text-federal" />
        Hero options
      </button>
    );
  }

  return (
    <aside
      id="hero-options"
      aria-label="Hero image options (review only)"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto w-fit max-w-[calc(100vw-1.5rem)] rounded-lg border border-line bg-white p-2 text-ink shadow-[0_18px_40px_-12px_rgb(10_22_36/0.55)] lg:inset-x-auto lg:bottom-auto lg:right-3 lg:top-[calc(50%+2rem)] lg:max-h-[calc(100vh-7rem)] lg:w-[5.5rem] lg:-translate-y-1/2 lg:overflow-y-auto"
    >
      <div className="flex items-start justify-between gap-1 pb-1.5 pl-1">
        <p className="text-xs font-semibold leading-tight text-steel">
          Hero, for review: <span className="text-ink">{choice.name}</span>
        </p>
        <button
          type="button"
          onClick={() => toggle(true)}
          data-hero-options-hide
          aria-expanded={true}
          aria-controls="hero-options"
          aria-label="Hide hero options"
          title="Hide"
          className="-mr-0.5 -mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md text-steel transition hover:bg-mist hover:text-ink"
        >
          <EyeOff aria-hidden className="size-4" />
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto lg:flex-col lg:gap-2 lg:overflow-visible">
        {groups.map((group) => (
          <div key={group.label} className="flex shrink-0 items-center gap-1.5 lg:block">
            <p className="text-[0.7rem] font-semibold text-steel max-lg:[writing-mode:vertical-rl] max-lg:rotate-180 lg:px-1 lg:pb-1">
              {group.label}
            </p>
            <ul className="flex gap-1.5 lg:flex-col">
              {group.options.map((option) => {
                const index = heroOptions.indexOf(option);
                const selected = option.id === choice.id;
                return (
                  <li key={option.id} className="shrink-0">
                    <a
                      href={`#hero=${option.id}`}
                      aria-current={selected ? "true" : undefined}
                      title={option.name}
                      className={cn(
                        "relative block h-12 w-[4.5rem] overflow-hidden rounded-md outline-offset-2 transition",
                        selected ? "ring-[3px] ring-signal" : "opacity-75 hover:opacity-100",
                      )}
                    >
                      <Image
                        src={option.src}
                        alt={`Option ${index + 1}: ${option.name}`}
                        fill
                        sizes="72px"
                        className={cn("object-cover", option.mirrored && "-scale-x-100")}
                      />
                      <span className="absolute bottom-0 left-0 rounded-tr bg-ink/80 px-1.5 text-[0.7rem] font-semibold leading-5 text-white">
                        {index + 1}
                      </span>
                      {option.video ? (
                        <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-ink/80">
                          <Play aria-hidden className="ml-px size-2.5 fill-white text-white" />
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
