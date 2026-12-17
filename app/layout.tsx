import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--serif", axes: ["opsz"] });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--sans" });

export const metadata: Metadata = {
  title: "Hiago Branco · Email & CRM Developer",
  description: "Email marketing developer working across CRM, front-end and AI. Braze, HubSpot, Salesforce, Webflow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
