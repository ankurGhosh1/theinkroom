import {
  siteConfig,
  socialProfileUrls,
  type OpeningHours,
} from "@/data/site";
import type { FaqItem } from "@/components/Faq";

/*
 * Every JSON-LD node on the site is built here, from src/data/site.ts.
 *
 * The root layout emits one site-wide @graph (WebSite, TattooParlor, Person).
 * Each page emits one more @graph for its own nodes, and refers to the three
 * site-wide entities by @id only, never by restating them.
 */

export const schemaIds = {
  website: `${siteConfig.url}/#website`,
  business: `${siteConfig.url}/#business`,
  soniya: `${siteConfig.url}/#soniya`,
} as const;

const ref = (id: string) => ({ "@id": id });

/** Site-relative path or absolute URL → absolute URL. */
function absoluteUrl(pathOrUrl: string) {
  return pathOrUrl.startsWith("http")
    ? pathOrUrl
    : `${siteConfig.url}${pathOrUrl}`;
}

/** Drops keys whose value is empty/undefined so no blank fields ship to Google. */
function compact<T extends Record<string, unknown>>(obj: T) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => {
      if (value === undefined || value === null || value === "") return false;
      if (Array.isArray(value) && value.length === 0) return false;
      return true;
    })
  );
}

function postalAddress() {
  const { streetAddress, locality, region, postalCode, country } =
    siteConfig.address;

  return compact({
    "@type": "PostalAddress",
    streetAddress,
    addressLocality: locality,
    addressRegion: region,
    postalCode,
    addressCountry: country,
  });
}

function geoCoordinates() {
  const { latitude, longitude } = siteConfig.geo;
  if (!latitude || !longitude) return undefined;

  return {
    "@type": "GeoCoordinates",
    latitude,
    longitude,
  };
}

function openingHoursSpecification(hours: readonly OpeningHours[]) {
  return hours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes,
  }));
}

/* ------------------------------------------------------------------ */
/* Site-wide entities: emitted once, by the root layout.                */
/* ------------------------------------------------------------------ */

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "en-IN",
    publisher: ref(schemaIds.business),
  };
}

/**
 * The one business entity on the site. `TattooParlor` is a schema.org subtype
 * of LocalBusiness. No other page declares a LocalBusiness of any kind.
 */
function tattooParlorSchema() {
  return compact({
    "@type": "TattooParlor",
    "@id": schemaIds.business,
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    image: siteConfig.businessImages.map(absoluteUrl),
    priceRange: siteConfig.priceRange,
    address: postalAddress(),
    geo: geoCoordinates(),
    openingHoursSpecification: openingHoursSpecification(
      siteConfig.openingHours
    ),
    hasMap: siteConfig.googleBusinessProfile,
    // The studio's Instagram and its Google Maps listing.
    sameAs: socialProfileUrls(),
    founder: ref(schemaIds.soniya),
  });
}

function personSchema() {
  const { founder } = siteConfig;

  return compact({
    "@type": "Person",
    "@id": schemaIds.soniya,
    name: founder.name,
    jobTitle: founder.jobTitle,
    image: absoluteUrl(founder.image),
    worksFor: ref(schemaIds.business),
    // Soniya's own profiles only; the studio's are on the business node.
    sameAs: [founder.instagram].filter(Boolean),
  });
}

/** The site-wide graph rendered on every page by the root layout. */
export function siteGraph() {
  return jsonLdGraph(websiteSchema(), tattooParlorSchema(), personSchema());
}

/* ------------------------------------------------------------------ */
/* Page-level nodes.                                                     */
/* ------------------------------------------------------------------ */

const pageUrl = (path: string) => `${siteConfig.url}${path}`;

/**
 * Identifies the current page and ties it to the site and the business.
 * `type` narrows it to a WebPage subtype where the page is one (ProfilePage,
 * CollectionPage). The page links to its BreadcrumbList by @id.
 */
export function webPageSchema({
  type = "WebPage",
  name,
  path,
  description,
  mainEntity,
}: {
  type?: "WebPage" | "ProfilePage" | "CollectionPage";
  name: string;
  path: string;
  description?: string;
  mainEntity?: unknown;
}) {
  return compact({
    "@type": type,
    "@id": pageUrl(path),
    url: pageUrl(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: ref(schemaIds.website),
    about: ref(schemaIds.business),
    breadcrumb: ref(`${pageUrl(path)}#breadcrumb`),
    mainEntity,
  });
}

/** `mainEntity` for a page whose subject is Soniya. */
export const soniyaRef = () => ref(schemaIds.soniya);

/**
 * Breadcrumb trail for a page. `path` is the page's own path; the last crumb
 * is normally that page.
 */
export function breadcrumbSchema(
  path: string,
  trail: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(path)}#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: pageUrl(crumb.path),
    })),
  };
}

/**
 * A service the business provides. No `offers`: prices are quoted per piece,
 * and price markup is deliberately kept off the site.
 */
export function serviceSchema({
  name,
  serviceType,
  path,
  description,
  areaServed,
}: {
  name: string;
  serviceType: string;
  path: string;
  description: string;
  areaServed: unknown;
}) {
  return {
    "@type": "Service",
    "@id": `${pageUrl(path)}#service`,
    name,
    serviceType,
    description,
    url: pageUrl(path),
    provider: ref(schemaIds.business),
    areaServed,
  };
}

/** The city as an areaServed value. */
export function kolkataPlace() {
  return { "@type": "City", name: "Kolkata" };
}

/**
 * A locality as an areaServed value. Not every area is inside Kolkata
 * (Howrah), so the place is described by its own name and state rather than
 * as "<area>, Kolkata".
 */
export function localityPlace(name: string) {
  return {
    "@type": "Place",
    name,
    address: {
      "@type": "PostalAddress",
      addressLocality: name,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
  };
}

export function blogPostingSchema({
  headline,
  description,
  path,
  image,
  publishedAt,
  updatedAt,
}: {
  headline: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    "@type": "BlogPosting",
    "@id": `${pageUrl(path)}#article`,
    headline,
    description,
    image: absoluteUrl(image),
    datePublished: publishedAt,
    dateModified: updatedAt,
    inLanguage: "en-IN",
    author: ref(schemaIds.soniya),
    publisher: ref(schemaIds.business),
    mainEntityOfPage: ref(pageUrl(path)),
  };
}

/**
 * FAQPage for a visible FAQ. Pass the same items the page renders, so the
 * answers match the page word for word. Returns undefined for an empty list,
 * which jsonLdGraph drops.
 */
export function faqSchema(items: FaqItem[]) {
  if (items.length === 0) return undefined;

  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Wraps one or more schema objects into a single @graph document. */
export function jsonLdGraph(...nodes: unknown[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

/**
 * Escapes `<` so a stray closing tag inside any string can never break out of
 * the <script> block.
 */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
