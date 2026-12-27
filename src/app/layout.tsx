import type { Metadata } from "next";
import { Blinker, Public_Sans } from "next/font/google";
import { SITE_URL } from "@/content";
import "./globals.css";

const heading = Blinker({ variable: "--font-heading", subsets: ["latin"], weight: ["700", "800"] });
const body = Public_Sans({ variable: "--font-body", subsets: ["latin"] });

const title = "All In One Home Improvement Services | Poplar Grove and Rockford, IL";
const description =
  "Landscaping, tree removal, concrete, carpentry and home remodeling around Poplar Grove, Caledonia and Rockford, Illinois. Get a free estimate or call (815) 516-3716.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: ["/photos/wall3.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
