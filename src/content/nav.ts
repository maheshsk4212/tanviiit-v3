import type { StaticImageData } from "next/image";

import gsaLogo from "@/assets/agencies/gsa.svg";
import nasaLogo from "@/assets/agencies/nasa.svg";

import {
  contactPaths,
  contractNumber,
  jointVenture,
  jointVentures,
  sectorTabs,
  solutionAreas,
  vehicleProfiles,
} from "./site";

/**
 * The site's menus, used by the desktop mega menu, the mobile menu and the
 * footer so the three can never disagree.
 *
 * Capability, sector and vehicle links are built from the content file rather
 * than typed again here.
 */

export type NavLink = {
  label: string;
  href: string;
  note?: string;
  icon?: StaticImageData;
  /** Links shown indented under this one, such as each joint venture. */
  sublinks?: NavLink[];
};

/** The agency logo shown beside each contract vehicle in the menus. */
const vehicleLogos: Record<string, StaticImageData> = {
  "sewp-vi": nasaLogo,
  "gsa-mas": gsaLogo,
};

export type NavGroup = {
  key: string;
  label: string;
  href: string;
  /** One sentence shown at the left of the open panel. */
  intro: string;
  overview: string;
  columns: { heading: string; links: NavLink[] }[];
};

const shortNotes: Record<string, string> = {
  "application-development-modernization": "Build, integrate and modernize applications",
  "data-analytics": "BI, engineering, integration and reporting",
  "cloud-devsecops": "Cloud engineering, CI/CD and automation",
  cybersecurity: "Assessments, engineering and compliance",
  "enterprise-architecture": "Architecture, assessments and roadmaps",
  "software-engineering": "Full-stack, API and database development",
  "quality-engineering": "IV&V, test automation and performance",
  "emerging-technologies": "Evaluation, prototypes and automation",
};

/**
 * The menu groups, in the order the client set on 1 Dec 2026: About Us,
 * Capabilities, Contract Vehicles, Who We Serve, then Careers and Contact Us
 * (navPlain and the header button). The labels are the client's wording.
 */
const groups: NavGroup[] = [
  {
    key: "capabilities",
    label: "Capabilities",
    href: "/capabilities",
    intro: "Eight solution areas, delivered by one engineering team from design through testing.",
    overview: "All capabilities",
    columns: [
      {
        heading: "Solution areas",
        links: solutionAreas.map((area) => ({
          label: area.name,
          href: `/capabilities/${area.slug}`,
          note: shortNotes[area.slug],
        })),
      },
    ],
  },
  {
    key: "who-we-serve",
    label: "Who We Serve",
    href: "/who-we-serve",
    intro: "Federal, state and local agencies, defense programs, health systems and regulated industry.",
    overview: "All sectors",
    columns: [
      {
        heading: "Sectors",
        links: sectorTabs.map((sector) => ({
          label: sector.tab,
          href: `/who-we-serve#${sector.key}`,
          note: sector.eyebrow,
        })),
      },
    ],
  },
  {
    key: "contract-vehicles",
    label: "Contract Vehicles",
    href: "/contract-vehicles",
    intro: "Two contract vehicles: NASA SEWP VI for IT mission-based services, and the GSA Multiple Award Schedule.",
    overview: "Compare both vehicles",
    columns: [
      {
        heading: "Contract vehicles",
        links: vehicleProfiles.map((vehicle) => ({
          label: vehicle.name,
          href: "href" in vehicle && vehicle.href ? vehicle.href : `/contract-vehicles#${vehicle.id}`,
          note: `${vehicle.kind}. Contract No. ${contractNumber(vehicle)}`,
          icon: vehicleLogos[vehicle.id],
        })),
      },
    ],
  },
  {
    key: "company",
    label: "About Us",
    href: "/about",
    intro: "A technology and consulting company in Chantilly, Virginia, serving clients since 2008.",
    overview: "About Tanvi IT",
    columns: [
      {
        heading: "About Tanvi IT",
        links: [
          { label: "Our story", href: "/about", note: "Who we are and how we work" },
          { label: "Leadership", href: "/about#leadership", note: "The Leadership Team" },
          {
            label: "Certifications",
            href: "/about#certifications",
            note: "ISO, CMMI and SBA credentials",
          },
          {
            label: jointVentures.title,
            href: "/about#joint-ventures",
            sublinks: [{ label: jointVenture.title, href: `/about#${jointVenture.id}` }],
          },
          { label: "News", href: "/news", note: "Awards and announcements" },
        ],
      },
    ],
  },
];

const order = ["company", "capabilities", "contract-vehicles", "who-we-serve"];
export const navGroups: NavGroup[] = order.map((key) => groups.find((group) => group.key === key)!);

/** Plain links that sit beside the groups in the header. */
export const navPlain: NavLink[] = [{ label: "Careers", href: "/careers" }];

export const contactHref = "/contact";

/** The routes the contact form offers: the three contact paths, plus job candidates. */
export const contactRoutes = [...contactPaths.map((path) => path.name), "Careers"];
