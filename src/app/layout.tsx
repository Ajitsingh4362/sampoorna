import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Footer, MobileBar } from "@/components/Footer";
import { Header } from "@/components/Header";
import { doctors, hospital, siteUrl } from "@/content/hospital";
import "./globals.css";

const head = Red_Hat_Display({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text", display: "swap" });

const description = "Eye and dental hospital in Paliganj, Patna. Cataract surgery, glasses, retina and glaucoma checks, root canal, implants, scaling and fillings. Call 7903742347.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${hospital.name}, Paliganj, Patna`, template: `%s | Sampoorna Hospital, Paliganj` },
  description,
  openGraph: { type: "website", locale: "en_IN", siteName: hospital.name, title: `${hospital.name}, Paliganj`, description, images: [{ url: "/images/share.jpg", width: 1200, height: 630, alt: hospital.name }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

const hours = (days: string[]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "11:00", closes: "17:00" });
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "Dentist"],
  name: hospital.name,
  url: siteUrl,
  image: `${siteUrl}/images/share.jpg`,
  telephone: hospital.phones.map((n) => `+91${n}`),
  address: { "@type": "PostalAddress", streetAddress: `${hospital.address.line1}, ${hospital.address.line2}`, addressLocality: "Paliganj", addressRegion: "Bihar", postalCode: "801110", addressCountry: "IN" },
  openingHoursSpecification: [hours(["Sunday", "Tuesday", "Thursday", "Saturday"])],
  employee: doctors.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${head.variable} ${text.variable}`}>
      <body className="font-sans">
        <a href="#main" className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:absolute">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
