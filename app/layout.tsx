import type { Metadata, Viewport } from "next";
import { Assistant, David_Libre, Gveret_Levin } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/parts";
import { CALENDAR, PREVIEW, SITE_URL } from "@/lib/site";
import "./system.css";
import "./site.css";

const head = David_Libre({ weight: "700", subsets: ["hebrew", "latin"], variable: "--f-head", display: "swap" });
const body = Assistant({ subsets: ["hebrew", "latin"], variable: "--f-body", display: "swap" });
const hand = Gveret_Levin({ weight: "400", subsets: ["hebrew", "latin"], variable: "--f-hand", display: "swap" });

const description = "קורסים מוקלטים לאוניברסיטה הפתוחה ולבגרות במתמטיקה ובמדעי המחשב, עם דרך פתרון קבועה לכל סוג שאלה. 349 ₪ לקורס, ופרק אחד בחינם.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ישי אבקייב | קורסים לפתוחה ולבגרות, ושיעורים פרטיים", template: "%s | ישי אבקייב" },
  description, alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "he_IL", siteName: "ישי אבקייב", images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "יש לזה שיטה. ישי אבקייב" }] },
  ...(PREVIEW && { robots: { index: false, follow: false } }),
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#6dbbff" };

const person = { "@context": "https://schema.org", "@type": "Person", name: "ישי אבקייב", jobTitle: "מורה למתמטיקה ולמדעי המחשב", telephone: "+972533400746", url: SITE_URL, alumniOf: "האוניברסיטה הפתוחה", sameAs: [CALENDAR] };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${head.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <a className="skip" href="#main">דלגו לתוכן</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
