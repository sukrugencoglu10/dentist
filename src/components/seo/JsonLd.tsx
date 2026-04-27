import { CLINIC_INFO, SERVICES } from "@/lib/constants";

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC_INFO.name,
    image: `${process.env.NEXT_PUBLIC_SITE_URL}/images/dr-umut-demir.jpg`,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    telephone: CLINIC_INFO.phone,
    email: CLINIC_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address,
      addressLocality: CLINIC_INFO.district,
      addressRegion: CLINIC_INFO.city,
      postalCode: CLINIC_INFO.postalCode,
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.1167,
      longitude: 29.0667,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    priceRange: "$$",
    medicalSpecialty: "Dentistry",
    availableService: SERVICES.map((s) => ({
      "@type": "MedicalProcedure",
      name: s.name,
    })),
    sameAs: [
      "https://www.instagram.com/dtumutdemir",
      "https://www.facebook.com/dtumutdemir",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "250",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
