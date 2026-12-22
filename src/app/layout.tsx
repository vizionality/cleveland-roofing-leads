import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { AnalyticsBody, AnalyticsHead } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { TrackingCapture } from "@/components/TrackingCapture";
import { site } from "@/config/site";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `Cleveland Roof Repair and Replacement | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Request roof repair, replacement, leak, storm damage, inspection, and gutter help for homes in Cleveland, Ohio and nearby suburbs.",
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/logo.png", alt: `${site.name} logo` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>
        <JsonLd data={graph([organizationSchema(), websiteSchema()])} />
        <AnalyticsHead />
        <AnalyticsBody />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <TrackingCapture />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
