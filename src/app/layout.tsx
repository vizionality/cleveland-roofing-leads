import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { AnalyticsBody, AnalyticsHead } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TrackingCapture } from "@/components/TrackingCapture";
import { site } from "@/config/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Cleveland Roof Repair and Replacement`,
    template: `%s | ${site.name}`,
  },
  description:
    "Request roof repair, replacement, leak, storm damage, inspection, and gutter help for homes in Cleveland, Ohio.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>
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
