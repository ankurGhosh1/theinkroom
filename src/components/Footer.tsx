import Link from "next/link";
import React from "react";
import { Container } from "@/components/Container";
import { Dancing_Script } from "next/font/google";
import { PhoneIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import {
  siteConfig,
  formattedAddress,
  formatHours,
  whatsappLink,
} from "@/data/site";
import { serviceAreas } from "@/data/serviceAreas";

const dancingScript = Dancing_Script({ subsets: ["latin"], weight: "700" });

// Heroicons has no brand icons, so the Instagram glyph is drawn inline. It
// uses currentColor, so it takes the link's colour and hover state.
function InstagramIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Icons shown beside each social profile's name.
const socialIcons: Record<string, typeof InstagramIcon | undefined> = {
  Instagram: InstagramIcon,
};

export function Footer() {
  const navigation = [
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Why Ink Room", href: "/#whyinkroom" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQs", href: "/#faqs" },
  ];

  const services = [
    { label: "Tattoo Parlour in Kolkata", href: "/tattoo-parlour-in-kolkata" },
    { label: "Tattoo Prices", href: "/tattoo-prices-kolkata" },
    { label: "Female Tattoo Artist", href: "/female-tattoo-artist-kolkata" },
    { label: "Scar Cover-Ups", href: "/scar-cover-up-tattoos-kolkata" },
    { label: "Tattoo Course", href: "/tattoo-course" },
    { label: "Blog", href: "/blog" },
    { label: "Aftercare Guide", href: "/blog/tattoo-aftercare-guide-kolkata" },
    { label: "Choosing an Artist", href: "/blog/how-to-choose-a-tattoo-artist-in-kolkata" },
  ];

  const address = formattedAddress();

  return (
    <footer className="relative">
      <Container>
        <div className="grid max-w-screen-xl grid-cols-1 gap-10 pt-12 mx-auto mt-5 border-t border-neutral-800 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand + NAP — the visible counterpart to the LocalBusiness schema */}
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <p
                className={`text-3xl text-neutral-100 ${dancingScript.className}`}
              >
                The Ink Room
              </p>
            </Link>
            <p className="max-w-md mt-4 text-neutral-400 leading-relaxed">
              Custom tattoo studio in Behala, Kolkata, led by{" "}
              {siteConfig.founder.name}. Studio sessions and at-home
              appointments across the city.
            </p>

            {/* Studio profiles, then Soniya's own Instagram as "Artist". */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
              {siteConfig.social.map((profile) => {
                const Icon = socialIcons[profile.name];
                return (
                  <a
                    key={profile.name}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${profile.name}`}
                    className="inline-flex items-center gap-2 text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {profile.name}
                  </a>
                );
              })}
              {siteConfig.founder.instagram && (
                <a
                  href={siteConfig.founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.founder.name}, the artist, on Instagram`}
                  className="inline-flex items-center gap-2 text-neutral-400 hover:text-red-500 transition-colors"
                >
                  <UserCircleIcon className="w-4 h-4" aria-hidden="true" />
                  Artist
                </a>
              )}
            </div>
          </div>

          {/* Contact block — real, crawlable NAP */}
          <div>
            <p className="text-neutral-100 font-bold mb-4">Visit or Contact</p>
            <address className="not-italic text-neutral-400 space-y-3">
              <p className="leading-relaxed">{address}</p>

              <p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center gap-2 hover:text-red-500 transition-colors"
                >
                  <PhoneIcon className="w-4 h-4" aria-hidden="true" />
                  Call {siteConfig.phoneDisplay}
                </a>
              </p>

              {siteConfig.email && (
                <p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-red-500 transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              )}

              <p>
                <a
                  href={whatsappLink("Hey, I need a tattoo")}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-red-500 transition-colors"
                >
                  Message on WhatsApp
                </a>
              </p>
            </address>

            {siteConfig.openingHours.length > 0 && (
              <div className="mt-6">
                <p className="text-neutral-100 font-bold mb-3">Opening Hours</p>
                <ul className="text-neutral-400 space-y-1">
                  {siteConfig.openingHours.map((slot) => (
                    <li key={slot.days.join()}>{formatHours(slot)}</li>
                  ))}
                </ul>
              </div>
            )}

            {siteConfig.googleBusinessProfile && (
              <a
                href={siteConfig.googleBusinessProfile}
                target="_blank"
                rel="noopener"
                className="inline-block mt-6 text-neutral-400 hover:text-red-500 transition-colors"
              >
                Find us on Google Maps
              </a>
            )}
          </div>

          <div>
            <p className="text-neutral-100 font-bold mb-4">Explore</p>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-neutral-100 font-bold mb-4">Services &amp; Blog</p>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-neutral-100 font-bold mb-4">Areas We Serve</p>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/tattoo-parlour-in/${area.slug}`}
                    className="text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-10 text-sm text-center text-neutral-500">
          Copyright © {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
}
