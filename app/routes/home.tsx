import type { Route } from "./+types/home";
import { business, fullAddress, services } from "../data/business";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { About } from "../components/About";
import { WhyUs } from "../components/WhyUs";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

const description =
  "ייעוץ מס לשכירים ולעצמאים: החזרי מס, דוחות שנתיים, הנהלת חשבונות, הצהרות הון, ייצוג מול הרשויות וייעוץ פרישה. יותר מ-25 שנות ניסיון, פתח תקווה.";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${business.name} | ייעוץ מס והנהלת חשבונות בפתח תקווה` },
    { name: "description", content: description },
    { property: "og:title", content: business.name },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "he_IL" },
  ];
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: business.name,
  email: business.email,
  telephone: `+${business.whatsapp.intl}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.street}, ${business.address.detail}`,
    addressLocality: business.address.city,
    addressCountry: "IL",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: fullAddress,
  makesOffer: services
    .filter((s) => s.id !== "more")
    .map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <About />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
