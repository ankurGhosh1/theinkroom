/**
 * Single source of truth for business info (NAP), social profiles and
 * verification IDs. Everything that Google cross-checks between your site,
 * your Google Business Profile and your social accounts lives here.
 *
 * Blank fields are omitted from the page and the JSON-LD rather than shown
 * empty, so nothing false ships to Google. Keep business details identical to
 * the Google Business Profile.
 */

export type OpeningHours = {
  days: string[]; // schema.org day names, e.g. "Monday"
  opens: string; // 24h "HH:MM"
  closes: string; // 24h "HH:MM"
};

export type SocialProfile = {
  name: string;
  url: string;
};

export const siteConfig = {
  name: "The Ink Room",
  url: "https://www.theinkroom.in",
  tagline: "Custom tattoo studio in Behala, Kolkata",
  // Homepage meta description, reused verbatim as the business schema
  // description so the two never drift apart. The homepage targets "tattoo
  // artist in Kolkata"; "tattoo studio in Kolkata" belongs to
  // /tattoo-parlour-in-kolkata, so it is deliberately not used here.
  description:
    "Soniya is a tattoo artist in Kolkata. Custom fine line, script, floral and minimal tattoos at her one-artist studio in Behala, or at home. By appointment.",

  founder: {
    name: "Soniya",
    jobTitle: "Tattoo Artist",
    bio: "Soniya is the founder and resident artist at The Ink Room, a custom tattoo studio in Behala, Kolkata. She works primarily in fine line, floral, script and minimal styles, and designs every piece from scratch in consultation with the client.",
    // Soniya's own account: Meet Soniya, /female-tattoo-artist-kolkata, the
    // footer's "Follow Soniya" link and her Person schema. The studio's
    // account is in `social` below.
    instagram: "https://www.instagram.com/thebuckwheattt26/",
    // Colour photo of Soniya, used for her Person schema.
    image: "/img/soniya.png",
  },

  // Representative work for the business schema image.
  businessImages: ["/img/tattoo16.jpg", "/img/tattoo1.jpg", "/img/tattoo9.jpg"],

  /**
   * How sessions run, for /female-tattoo-artist-kolkata. Blank values are
   * left out of the page rather than guessed.
   */
  studio: {
    // "The consultation usually takes ___."
    consultationLength: "20 to 30 minutes",
    // Answers "Can I bring a friend?".
    companionPolicy:
      "Yes. You are welcome to bring someone with you to the session.",
  },

  /** /scar-cover-up-tattoos-kolkata. */
  scarCoverUp: {
    // "As a minimum, we ask that a scar is at least ___ old." The commonly
    // used minimum; the doctor's clearance still applies on top of it.
    minimumScarAge: "a year",
    // Prices are quoted per piece, never fixed, so this describes the approach.
    followUpPricing:
      "If a follow-up session is needed, it is quoted the same way, once the first session has healed and Soniya can see what it needs.",
  },

  phone: "+918961248160",
  phoneDisplay: "+91 89612 48160",
  whatsapp: "8961248160",

  // No business email; left blank so it is omitted from the footer and schema.
  email: "",

  address: {
    // Studio runs out of a private residence, so the landmark is published
    // rather than the exact door number. Keep this consistent with how the
    // address is set on the Google Business Profile.
    streetAddress: "Behala Chowrasta",
    locality: "Behala",
    region: "West Bengal",
    postalCode: "700061",
    country: "IN",
  },

  // Rounded to 4 decimal places (~11m). Deliberately not more precise: the
  // street address is withheld for privacy, so publishing house-level
  // coordinates would defeat that. This is well within tolerance for local SEO.
  geo: {
    latitude: "22.4841",
    longitude: "88.3068",
  },

  openingHours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "21:00",
    },
  ] as OpeningHours[],

  /**
   * schema.org expects a band symbol here, not a numeric range — "₹₹" reads as
   * mid-market. The real starting figure is published as visible copy instead
   * (see `startingPrice`), which is far more useful to both readers and Google.
   */
  priceRange: "₹₹",

  startingPrice: {
    amount: 599,
    currency: "INR",
    display: "₹599",
    note: "for a minimalist or tiny piece",
  },

  /**
   * Published prices. Every tattoo is quoted per piece: these are typical
   * ranges, never a fixed rate card. Used by the homepage pricing section and
   * /tattoo-prices-kolkata.
   */
  pricing: {
    atHomeMinimum: "₹999",
    // "You can pay by ___."
    paymentMethods: "UPI or cash",
    /** Typical ranges, not fixed rates. */
    typicalRanges: [
      { label: "Minimalist / tiny pieces", value: "₹599 – ₹799" },
      { label: "1 inch", value: "From ₹599" },
      { label: "1 to 3 inches", value: "Around ₹1,500" },
      { label: "Larger or custom work", value: "Quoted after consultation" },
    ],

    /**
     * Starting prices by style and service, shown as the grid on
     * /tattoo-prices-kolkata. Read prices from here rather than writing them
     * into a page, so every page shows the same figure.
     *
     * - fromPrice: starting price in rupees, shown as "From ₹X". null when the
     *   card shows priceLabel instead. Every figure ends in 99 by design.
     * - priceLabel: text shown instead of a number ("Free", "Included").
     * - icon: a Heroicons 24/solid component name, mapped in
     *   src/components/ServicePricing.tsx.
     * - bookAs: completes "I'd like to book ___" in the WhatsApp message and
     *   the Book button's aria-label.
     */
    services: [
      { slug: "your-own-design", title: "Your Own Design", description: "Bring your idea and Soniya draws it from scratch for your body and placement.", fromPrice: 1499, priceLabel: null, icon: "LightBulbIcon", bookAs: "a tattoo drawn from scratch" },
      { slug: "portrait", title: "Portrait Tattoos", description: "A portrait of someone you love, worked from your photo.", fromPrice: 7999, priceLabel: null, icon: "UserIcon", bookAs: "a portrait tattoo" },
      { slug: "anime", title: "Anime Tattoos", description: "Your favourite characters and scenes, in line work or full colour.", fromPrice: 3999, priceLabel: null, icon: "FilmIcon", bookAs: "an anime tattoo" },
      { slug: "realism", title: "Realism Tattoos", description: "Lifelike black and grey or colour work.", fromPrice: 5999, priceLabel: null, icon: "EyeIcon", bookAs: "a realism tattoo" },
      { slug: "minimalist", title: "Minimalist Tattoos", description: "Small, simple pieces: a symbol, a word, a few clean lines.", fromPrice: 599, priceLabel: null, icon: "SparklesIcon", bookAs: "a minimalist tattoo" },
      { slug: "fine-line", title: "Fine Line Tattoos", description: "Detailed, delicate work in thin lines: florals, script and fine illustration.", fromPrice: 1599, priceLabel: null, icon: "PencilIcon", bookAs: "a fine line tattoo" },
      { slug: "traditional", title: "Traditional Tattoos", description: "Bold lines and classic old-school motifs.", fromPrice: 2999, priceLabel: null, icon: "HeartIcon", bookAs: "a traditional tattoo" },
      { slug: "japanese", title: "Japanese Tattoos", description: "Dragons, koi, waves and blossoms in the Japanese style.", fromPrice: 6999, priceLabel: null, icon: "CloudIcon", bookAs: "a Japanese tattoo" },
      { slug: "black-and-grey", title: "Black & Grey", description: "Smooth shading in black ink only.", fromPrice: 3499, priceLabel: null, icon: "MoonIcon", bookAs: "a black and grey tattoo" },
      { slug: "colour", title: "Colour Tattoos", description: "Full-colour pieces built to stay bright as they heal.", fromPrice: 3999, priceLabel: null, icon: "SwatchIcon", bookAs: "a colour tattoo" },
      { slug: "mandala", title: "Mandala Tattoos", description: "Symmetrical patterns and dotwork.", fromPrice: 3499, priceLabel: null, icon: "SunIcon", bookAs: "a mandala tattoo" },
      { slug: "religious", title: "Religious Tattoos", description: "Shiva, Kali, Om and other spiritual designs, drawn with care.", fromPrice: 3999, priceLabel: null, icon: "FireIcon", bookAs: "a religious tattoo" },
      { slug: "sleeve", title: "Sleeve Tattoos", description: "Half and full sleeves, planned as one design across the arm.", fromPrice: 24999, priceLabel: null, icon: "ArrowsPointingOutIcon", bookAs: "a sleeve tattoo" },
      { slug: "cover-up", title: "Cover-Up Tattoos", description: "An old tattoo reworked into a new design.", fromPrice: 4999, priceLabel: null, icon: "Square2StackIcon", bookAs: "a cover-up tattoo" },
      { slug: "touch-up", title: "Touch-Up Tattoos", description: "Faded lines and colour refreshed.", fromPrice: 999, priceLabel: null, icon: "PaintBrushIcon", bookAs: "a tattoo touch-up" },
      { slug: "consultation", title: "Tattoo Consultation", description: "Talk through your idea and leave with a plan and a quote.", fromPrice: null, priceLabel: "Free", icon: "ChatBubbleLeftRightIcon", bookAs: "a tattoo consultation" },
      { slug: "aftercare", title: "Aftercare Support", description: "Aftercare instructions and a follow-up check with every tattoo.", fromPrice: null, priceLabel: "Included", icon: "ShieldCheckIcon", bookAs: "an aftercare check" },
    ],
    /** Pieces above this size need a deposit. */
    depositThreshold: "20 inches",
    depositPercent: "30%",

    // "Soniya draws your piece from scratch, with ___."
    designRevisions: "one round of changes",

    /**
     * Recent pieces on the prices page. Size and price are optional: when
     * blank they are simply not shown, and the section is titled "Recent
     * pieces" rather than "Recent pieces and what they cost".
     */
    recentPieces: [
      { image: "/img/tattoo16.jpg", title: "Single-line dancing couple", alt: "Single-line fine line tattoo of a dancing couple on the ribs", placement: "Side of the ribs", size: "", price: "" },
      { image: "/img/tattoo2.jpg", title: "Three small dragons", alt: "Three small black dragons tattooed across the collarbone", placement: "Collarbone", size: "", price: "" },
      { image: "/img/tattoo15.jpg", title: "Crescent moon and floral garland", alt: "Crescent moon and floral garland tattoo on the back of the neck", placement: "Back of the neck", size: "", price: "" },
      { image: "/img/tattoo4.jpg", title: "Hourglass landscape", alt: "Hourglass landscape tattoo in black linework on the forearm", placement: "Forearm", size: "", price: "" },
      { image: "/img/tattoo13.jpg", title: "Watercolour hummingbird", alt: "Watercolour-style hummingbird tattoo on the chest", placement: "Chest, below the collarbone", size: "", price: "" },
      { image: "/img/tattoo14.jpg", title: "Snake and rose", alt: "Snake and rose colour tattoo running from the hand up the arm", placement: "Hand and forearm", size: "", price: "" },
    ],
  },

  social: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/_theinkroom_/",
    },
  ] as SocialProfile[],

  // Tracking parameters stripped — this is the canonical place URL.
  googleBusinessProfile:
    "https://www.google.com/maps/place/The+Ink+Room+-+Tattoo+Parlour+Kolkata/data=!4m2!3m1!1s0x0:0xf0fc136b8c6068ca",
  // Keyless embed of the same listing: 17364775615871346890 is the decimal
  // form of the place ID 0xf0fc136b8c6068ca above.
  googleMapsEmbed:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s17364775615871346890",

  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-XPHHQE4W71",
  },

  // Search Console is already verified by another method, so this stays empty.
  // Only needed if you ever re-verify via the HTML meta tag route.
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
} as const;

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Human-readable address line, skipping any parts not filled in yet. */
export function formattedAddress() {
  const { streetAddress, locality, region, postalCode } = siteConfig.address;
  return [streetAddress, locality, "Kolkata", region, postalCode]
    .filter(Boolean)
    .join(", ");
}

const WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function to12Hour(time: string) {
  const [hourText, minute] = time.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}${minute === "00" ? "" : `:${minute}`} ${suffix}`;
}

/** "Mon – Sat" when the days run consecutively, otherwise a comma list. */
function formatDays(days: readonly string[]) {
  const indices = days.map((day) => WEEK.indexOf(day)).sort((a, b) => a - b);
  const consecutive = indices.every(
    (value, i) => i === 0 || value === indices[i - 1] + 1
  );

  if (consecutive && indices.length > 2) {
    return `${WEEK[indices[0]].slice(0, 3)} – ${WEEK[
      indices[indices.length - 1]
    ].slice(0, 3)}`;
  }
  return indices.map((index) => WEEK[index].slice(0, 3)).join(", ");
}

/** "Mon – Sun: 11 AM – 9 PM". Shared by the footer and the studio page. */
export function formatHours(slot: OpeningHours) {
  return `${formatDays(slot.days)}: ${to12Hour(slot.opens)} – ${to12Hour(
    slot.closes
  )}`;
}

export const socialProfileUrls = () =>
  [
    ...siteConfig.social.map((profile) => profile.url),
    siteConfig.googleBusinessProfile,
  ].filter(Boolean);
