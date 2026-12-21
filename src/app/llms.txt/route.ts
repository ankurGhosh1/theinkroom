import { siteConfig, formattedAddress, formatHours } from "@/data/site";

/*
 * /llms.txt: a plain-text summary of the studio for AI tools.
 *
 * Generated here rather than kept in /public because CLAUDE.md requires
 * every price on the site to be read from src/data/site.ts. The address,
 * hours, phone, Instagram links and starting prices come from there; the
 * rest is fixed text. Not listed in the sitemap, by decision.
 */

export const dynamic = "force-static";

const { pricing, social, founder } = siteConfig;

/** Fails the build rather than shipping a blank or guessed value. */
function required<T>(value: T | undefined | null | "", label: string): T {
  if (value === undefined || value === null || value === "") {
    throw new Error(`llms.txt: missing ${label} in src/data/site.ts`);
  }
  return value;
}

/** "From" price of a service in pricing.services, as "₹1,599". */
function fromPrice(slug: string) {
  const service = pricing.services.find((s) => s.slug === slug);
  const amount = required(service?.fromPrice, `fromPrice for "${slug}"`);
  return `₹${amount.toLocaleString("en-IN")}`;
}

function buildLlmsTxt() {
  const address = required(formattedAddress(), "address");
  const hours = required(
    siteConfig.openingHours.map(formatHours).join("; "),
    "opening hours"
  );
  const phone = required(siteConfig.phoneDisplay, "phone");
  const studioInstagram = required(
    social.find((profile) => profile.name === "Instagram")?.url,
    "studio Instagram"
  );
  const artistInstagram = required(founder.instagram, "artist Instagram");
  const url = siteConfig.url;

  return `# The Ink Room

> The Ink Room is an all-female, appointment-only tattoo studio in Behala, Kolkata,
> India. Every tattoo is designed from scratch and tattooed by one artist, Soniya.
> Sessions happen at the studio or at the client's home.

- Location: ${address}
- Hours: ${hours}, by appointment
- Phone and WhatsApp: ${phone}
- Booking: message on WhatsApp with your idea, a rough size and the placement
- Studio Instagram: ${studioInstagram}
- Artist Instagram (Soniya): ${artistInstagram}
- Styles: fine line, minimalist, portrait, realism, anime, traditional, Japanese,
  black and grey, colour, mandala, religious, sleeves, cover-ups, scar cover-ups and
  touch-ups. No flash sheets. No piercing.
- Starting prices: minimalist from ${fromPrice("minimalist")}, fine line from ${fromPrice("fine-line")}, your own design
  from ${fromPrice("your-own-design")}. Final price is confirmed at a free consultation.

## Main pages

- [Home](${url}/): the studio, Soniya's work and how to book
- [Tattoo Studio in Kolkata](${url}/tattoo-parlour-in-kolkata): the studio in Behala, how to get there, studio and at-home sessions, areas served
- [Female Tattoo Artist in Kolkata](${url}/female-tattoo-artist-kolkata): about Soniya and what a session with a female artist is like
- [Tattoo Prices in Kolkata](${url}/tattoo-prices-kolkata): starting prices by style and how quotes work
- [Scar Cover-Up Tattoos](${url}/scar-cover-up-tattoos-kolkata): tattooing over surgical, C-section and burn scars
- [Tattoo Course](${url}/tattoo-course): learn tattooing with Soniya in Kolkata

## Guides

- [Getting Your First Tattoo](${url}/blog/first-tattoo-guide): design, placement, pain and preparation
- [Tattoo Aftercare in Kolkata](${url}/blog/tattoo-aftercare-guide-kolkata): healing in Kolkata's heat and humidity
- [Tattoo Aftercare Products in India](${url}/blog/tattoo-aftercare-products-india): what to use on a healing tattoo
- [How to Choose a Tattoo Artist in Kolkata](${url}/blog/how-to-choose-a-tattoo-artist-in-kolkata): what to check before booking
- [What to Expect from a Female Tattoo Artist](${url}/blog/female-tattoo-artist-what-to-expect): the appointment start to finish
- [Small Tattoo Cost in Kolkata](${url}/blog/small-tattoo-cost-kolkata): what small pieces cost and why
- [What Should a Tattoo Cost?](${url}/blog/what-should-a-tattoo-cost): how tattoo pricing works
- [Permanent Tattoo Cost in India](${url}/blog/permanent-tattoo-cost-india): price ranges and hidden costs

## Optional

- [Blog](${url}/blog): all guides and articles
- [Tattoo artist in Behala](${url}/tattoo-parlour-in/behala)
- [Tattoo artist near Joka](${url}/tattoo-parlour-in/joka)
- [Tattoo artist near Thakurpukur](${url}/tattoo-parlour-in/thakurpukur)
- [Tattoo artist near New Alipore](${url}/tattoo-parlour-in/new-alipore)
`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
