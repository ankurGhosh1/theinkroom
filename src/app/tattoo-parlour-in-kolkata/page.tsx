import Link from "next/link";
import { ServiceAreasGrid } from "@/components/ServiceAreasGrid";
import { FaqSection } from "@/components/FaqSection";
import { Gallery } from "@/components/Gallery";
import { Cta } from "@/components/Cta";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/components/Metadata";
import type { FaqItem } from "@/components/Faq";
import { serviceAreas } from "@/data/serviceAreas";
import {
  siteConfig,
  formattedAddress,
  formatHours,
  whatsappLink,
} from "@/data/site";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdGraph,
  webPageSchema,
} from "@/lib/schema";

/*
 * This page owns the local commercial cluster: tattoo studio / shop / parlour
 * in Kolkata. The homepage targets "tattoo artist in Kolkata" instead, so the
 * two do not compete. The URL stays /tattoo-parlour-in-kolkata: it is the one
 * Google already ranks.
 *
 * The TattooParlor (LocalBusiness) node, with address, geo, hours, telephone
 * and sameAs, is emitted site-wide by the root layout; this page refers to it
 * by @id rather than repeating it.
 */

const path = "/tattoo-parlour-in-kolkata";
const description =
  "Looking for a tattoo studio or tattoo parlour in Kolkata? The Ink Room is a private, all-female, appointment-only tattoo shop in Behala, run by Soniya.";

const { pricing, startingPrice } = siteConfig;
const address = formattedAddress();

export const metadata = createPageMetadata({
  title: "Tattoo Studio & Parlour in Kolkata",
  description,
  image: "/img/tattoo9.jpg",
  url: path,
});

const portfolio = [
  { src: "/img/tattoo16.jpg", alt: "Single-line fine line tattoo of a dancing couple on the ribs" },
  { src: "/img/tattoo15.jpg", alt: "Crescent moon and floral garland tattoo on the back of the neck" },
  { src: "/img/tattoo9.jpg", alt: "Minimal crescent moon and stars tattoo on the forearm" },
  { src: "/img/tattoo13.jpg", alt: "Watercolour-style hummingbird tattoo on the chest" },
  { src: "/img/tattoo2.jpg", alt: "Three small black dragons tattooed across the collarbone" },
  { src: "/img/tattoo4.jpg", alt: "Hourglass landscape tattoo in black linework on the forearm" },
  { src: "/img/tattoo14.jpg", alt: "Snake and rose colour tattoo running from the hand up the arm" },
  { src: "/img/tattoo1.jpg", alt: "Colour portrait tattoo of a woman on the upper arm" },
];

/**
 * Visiting-the-studio FAQs. Kept distinct from the homepage FAQs (the artist)
 * and the per-area FAQs (local travel detail).
 */
const studioFaq: FaqItem[] = [
  {
    question: "Where is your tattoo studio in Kolkata?",
    answer: `The studio is at ${address}, in Behala. Behala Chowrasta is the nearest major landmark. On Google Maps it is listed as The Ink Room - Tattoo Parlour Kolkata, which gives you directions to the door.`,
  },
  {
    question: "Can I walk in, or do I need an appointment?",
    answer:
      "You need an appointment. Every design is drawn for you before the session, and only one client is booked at a time, so there is no walk-in queue. Message on WhatsApp first and your slot is held for you.",
  },
  {
    question: "How is The Ink Room different from other tattoo shops in Kolkata?",
    answer:
      "It is one artist, start to finish. Soniya designs and tattoos every piece herself, so your idea is never handed to whoever happens to be free. It is an all-female, appointment-only studio with one client at a time, every design is drawn from scratch with no flash catalogue, and you can choose the studio or your own home. It is not the cheapest option in the city, and it does not try to be. You are paying for time, privacy and a design made for you.",
  },
  {
    question: "Do you offer at-home tattoo sessions?",
    answer: `Yes. Soniya brings the full setup to you across ${serviceAreas.length} areas of Kolkata and Howrah, with a minimum spend of ${pricing.atHomeMinimum}. The protocol is the same as in the studio: single-use needles and ink caps opened in front of you, barrier film on every surface used, autoclave-sterilised reusable tools, and sharps taken away for disposal. You provide a clean table, a chair, a power point and good light in a room that can stay undisturbed. At-home suits small to medium pieces. Larger work is usually better in the studio.`,
  },
  {
    question: "How do I book?",
    answer: `Message on WhatsApp or call ${siteConfig.phoneDisplay} with your idea, a rough size in inches, the placement and a preferred date. After a free consultation you get a quote for your exact design, and a date once the design is agreed. For the studio and nearby areas, a couple of days' notice is usually enough. Further areas like New Town, Salt Lake and Dum Dum need several days.`,
  },
];

const h2 = "text-3xl lg:text-4xl font-serif font-bold text-neutral-100 mb-6";
const p = "text-neutral-300 text-lg leading-relaxed mb-6";
const link = "text-red-500 hover:text-red-400 transition-colors";

export default function TattooStudioKolkata() {
  const schema = jsonLdGraph(
    webPageSchema({
      name: "Tattoo Parlour and Studio in Kolkata",
      path,
      description,
    }),
    breadcrumbSchema(path, [
      { name: "Home", path: "/" },
      { name: "Tattoo Parlour and Studio in Kolkata", path },
    ]),
    faqSchema(studioFaq)
  );

  return (
    <>
      <JsonLd data={schema} />

      <section className="pt-40 pb-16">
        <Container>
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
                <li>
                  <Link href="/" className="hover:text-red-500 transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-neutral-300">
                  Tattoo Parlour and Studio in Kolkata
                </li>
              </ol>
            </nav>

            <p className="text-red-500 uppercase tracking-widest text-sm font-bold mb-6">
              Behala · Kolkata
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-neutral-100 leading-tight mb-6">
              Tattoo Parlour and Studio in Kolkata
            </h1>
            <p className="text-neutral-300 text-lg md:text-xl leading-relaxed mb-6">
              The Ink Room is a tattoo studio in Kolkata run by one artist,{" "}
              {siteConfig.founder.name}. If you want a tattoo parlour in Kolkata
              without a busy shop floor, ours is private, all-female and by
              appointment.
            </p>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8">
              The studio is in Behala, and Behala Chowrasta is the nearest major
              landmark. There is one client in the room at a time. You can come
              to the studio, or {siteConfig.founder.name} can bring the full
              sterile setup to your home. Some people call it a tattoo shop,
              some a tattoo parlour. Either
              way, this page covers what you need before you book: where we
              are, how to get here, what we do, and how booking works. Every
              design is drawn from scratch for you, in fine line, script,
              floral, geometric or minimal styles.
            </p>
            <a
              href={whatsappLink("Hey, I need a tattoo")}
              target="_blank"
              rel="noopener"
              className="inline-block px-10 py-4 text-lg font-medium text-white bg-red-600 hover:bg-red-700 transition-colors rounded-md"
            >
              Connect on WhatsApp
            </a>
          </div>
        </Container>
      </section>

      {/* Where the studio is and how to get there */}
      <section className="py-20 border-y border-neutral-800" id="studio">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>Our tattoo parlour in Behala, Kolkata</h2>
            <p className={p}>
              The studio is a private room with a proper artist chair, good
              lighting and a sterilisation station. There is no shopfront and
              no waiting area full of strangers. You arrive at your booked time,
              and it is just you, {siteConfig.founder.name} and anyone you
              choose to bring.
            </p>

            <dl className="mb-10 bg-neutral-900 border border-neutral-800 rounded-2xl">
              <div className="px-6 py-5 border-b border-neutral-800">
                <dt className="text-neutral-100 font-bold mb-1">Address</dt>
                <dd className="text-neutral-300 leading-relaxed">{address}</dd>
              </div>
              <div className="px-6 py-5 border-b border-neutral-800">
                <dt className="text-neutral-100 font-bold mb-1">Landmark</dt>
                <dd className="text-neutral-300 leading-relaxed">
                  Behala Chowrasta is the nearest major landmark.
                </dd>
              </div>
              <div className="px-6 py-5 border-b border-neutral-800">
                <dt className="text-neutral-100 font-bold mb-1">Getting here</dt>
                <dd className="text-neutral-300 leading-relaxed">
                  Behala Chowrasta and Sakherbazar are both stations on the
                  Purple Line metro along Diamond Harbour Road, and buses and
                  autos run the length of the road all day. Open the map below
                  for directions to the door.
                </dd>
              </div>
              {siteConfig.openingHours.length > 0 && (
                <div className="px-6 py-5 border-b border-neutral-800">
                  <dt className="text-neutral-100 font-bold mb-1">Hours</dt>
                  <dd className="text-neutral-300 leading-relaxed">
                    {siteConfig.openingHours.map((slot) => (
                      <span key={slot.days.join()} className="block">
                        {formatHours(slot)}
                      </span>
                    ))}
                    <span className="block text-neutral-400">
                      By appointment only.
                    </span>
                  </dd>
                </div>
              )}
              <div className="px-6 py-5">
                <dt className="text-neutral-100 font-bold mb-1">
                  Phone and WhatsApp
                </dt>
                <dd className="text-neutral-300 leading-relaxed">
                  <a href={`tel:${siteConfig.phone}`} className={link}>
                    {siteConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-neutral-800 mb-4">
              <iframe
                src={siteConfig.googleMapsEmbed}
                title="Map showing The Ink Room tattoo studio in Behala, Kolkata"
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={siteConfig.googleBusinessProfile}
              target="_blank"
              rel="noopener"
              className={link}
            >
              Open in Google Maps
            </a>

            <h3 className="text-2xl font-serif font-bold text-neutral-100 mt-12 mb-4">
              Before you come in
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              Bring a valid photo ID showing you are 18 or over. Eat a proper
              meal beforehand, and wear something that gives easy access to the
              placement: a loose sleeve for forearm work, a vest for shoulder or
              back pieces. You are welcome to bring someone with you.
            </p>
          </div>
        </Container>
      </section>

      {/* Studio vs at-home: the decision most people actually need help with */}
      <section className="py-20 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>Studio session or at-home appointment?</h2>
            <p className="text-neutral-300 text-lg leading-relaxed mb-10">
              Both use the same artist, the same equipment and the same
              sterilisation protocol. The difference is practical, not one of
              quality. Here is how to pick.
            </p>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-4">
                  The Behala studio
                </h3>
                <ul className="space-y-3 text-neutral-400 leading-relaxed">
                  <li>Purpose-built chair and lighting for long sittings</li>
                  <li>Best for larger pieces and multi-session work</li>
                  <li>Nothing for you to set up or clear out</li>
                  <li>Easiest if you are in Behala, Barisha or Tollygunge</li>
                </ul>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-4">
                  At-home appointments
                </h3>
                <ul className="space-y-3 text-neutral-400 leading-relaxed">
                  <li>Full sterile kit brought to your door</li>
                  <li>Best for small to medium pieces</li>
                  <li>You provide a table, chair, power point and good light</li>
                  <li>Worth it if crossing the city is the thing stopping you</li>
                </ul>
              </div>
            </div>

            <p className="text-neutral-400 leading-relaxed mt-10">
              Not sure which suits your piece? Message the design and placement
              on WhatsApp and you will get a straight recommendation, including
              being told the studio is the better call if it is.{" "}
              <Link href="/blog/first-tattoo-guide" className={link}>
                The first-tattoo guide
              </Link>{" "}
              covers what to expect either way.
            </p>
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="py-20 border-b border-neutral-800" id="what-we-do">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className={h2}>What we do</h2>
            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              <div className="border-t border-neutral-800 pt-6">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-3">
                  Your own design
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  Every piece is drawn from scratch and tattooed by{" "}
                  {siteConfig.founder.name}. If you would be more at ease with a
                  woman, read about booking a{" "}
                  <Link href="/female-tattoo-artist-kolkata" className={link}>
                    female tattoo artist in Kolkata
                  </Link>
                  .
                </p>
              </div>
              <div className="border-t border-neutral-800 pt-6">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-3">
                  Scar cover-ups
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  Designs drawn around surgical, C-section and burn scars and
                  stretch marks, after a private consultation. Read what is
                  realistic with{" "}
                  <Link href="/scar-cover-up-tattoos-kolkata" className={link}>
                    scar cover-up tattoos
                  </Link>
                  .
                </p>
              </div>
              <div className="border-t border-neutral-800 pt-6">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-3">
                  Prices
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  Every tattoo is quoted per piece. Small pieces start from{" "}
                  {startingPrice.display}, at-home sessions have a{" "}
                  {pricing.atHomeMinimum} minimum, and the consultation is free.
                  See our{" "}
                  <Link href="/tattoo-prices-kolkata" className={link}>
                    tattoo prices in Kolkata
                  </Link>{" "}
                  for typical ranges.
                </p>
              </div>
              <div className="border-t border-neutral-800 pt-6">
                <h3 className="text-xl font-serif font-bold text-neutral-100 mb-3">
                  Tattoo course
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  Hands-on training with {siteConfig.founder.name} in machine
                  handling, hygiene, line work and shading. Details are on the{" "}
                  <Link href="/tattoo-course" className={link}>
                    tattoo course
                  </Link>{" "}
                  page.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Gallery images={portfolio} />

      <ServiceAreasGrid />

      <FaqSection
        items={studioFaq}
        title="Visiting the Studio | Frequently Asked Questions"
        id="studio-faqs"
      />

      <Cta />
    </>
  );
}
