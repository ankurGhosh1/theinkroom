import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site";
import { siteGraph } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"] });
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  // Lets every page use relative canonical/OG paths and have them resolve
  // against the production origin.
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "The Ink Room | Tattoo Studio in Kolkata",
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "The Ink Room is a tattoo studio in Behala, Kolkata led by Soniya, offering hygienic, custom tattoos and tattoo making training.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name }],
  creator: siteConfig.founder.name,
  publisher: siteConfig.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
    url: siteConfig.url,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    // TODO: add a 180x180 PNG at /public/apple-touch-icon.png and uncomment
    // apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.webmanifest",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  ...(siteConfig.googleSiteVerification
    ? { verification: { google: siteConfig.googleSiteVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="dark">
      <body className={`${inter.className} ${playfairDisplay.variable}`}>
        {/* Site-wide WebSite, TattooParlor and Person. Page-level schema
            refers to these by @id rather than repeating them. */}
        <JsonLd data={siteGraph()} />
        <Analytics />
        <Navbar />
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
