import { BOOKSY_DESCRIPTION, BOOKSY_REVIEW_COUNT, BOOKSY_RATING, BOOKSY_URL } from "@/lib/booksy";

type SeoLanguage = "es" | "en" | "ca";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://barcelonabarber.com";

export const siteUrl = rawSiteUrl.endsWith("/") ? rawSiteUrl.slice(0, -1) : rawSiteUrl;

export const defaultKeywords = [
  "barberia en barcelona",
  "barberia barcelona",
  "barbero barcelona",
  "corte de pelo barcelona",
  "barba y corte barcelona",
  "barcelona barber",
  "barberia zona centro",
  "reserva barberia booksy",
  "plantilla web barberia",
];

const localFaqByLanguage: Record<SeoLanguage, Array<{ question: string; answer: string }>> = {
  es: [
    {
      question: "Donde esta Barcelona Barber en Barcelona?",
      answer: "Direccion de ejemplo: Calle Ejemplo, 123, 08000, Barcelona.",
    },
    {
      question: "Como reservo una cita en Barcelona Barber?",
      answer: "Puedes reservar online en Booksy, disponible 24/7.",
    },
    {
      question: "Que servicios ofrece la barberia?",
      answer:
        "Realizamos corte de cabello, barba completa, barba express, diseno de cejas, limpieza facial y packs de corte + barba.",
    },
    {
      question: "Barcelona Barber tiene buenas resenas?",
      answer: `Si. Nuestros clientes nos valoran con ${BOOKSY_RATING}/5 en Booksy.`,
    },
  ],
  en: [
    {
      question: "Where is Barcelona Barber located in Barcelona?",
      answer: "Example address: Example Street, 123, 08000, Barcelona.",
    },
    {
      question: "How do I book an appointment at Barcelona Barber?",
      answer: "You can book online on Booksy, available 24/7.",
    },
    {
      question: "What services does the barbershop offer?",
      answer:
        "We provide haircut, full beard, express beard, eyebrow design, facial clean service, and haircut + beard combos.",
    },
    {
      question: "Does Barcelona Barber have good reviews?",
      answer: `Yes. Our clients rate us ${BOOKSY_RATING}/5 on Booksy.`,
    },
  ],
  ca: [
    {
      question: "On es troba Barcelona Barber a Barcelona?",
      answer: "Adreca d'exemple: Carrer Exemple, 123, 08000, Barcelona.",
    },
    {
      question: "Com puc reservar una cita a Barcelona Barber?",
      answer: "Pots reservar online a Booksy, disponible 24/7.",
    },
    {
      question: "Quins serveis ofereix la barberia?",
      answer:
        "Fem tall de cabell, barba completa, barba express, disseny de celles, neteja facial i packs de tall + barba.",
    },
    {
      question: "Barcelona Barber te bones ressenyes?",
      answer: `Si. Els nostres clients ens valoren amb ${BOOKSY_RATING}/5 a Booksy.`,
    },
  ],
};

export function getLocalFaq(language: SeoLanguage) {
  return localFaqByLanguage[language] ?? localFaqByLanguage.es;
}

export function getStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BarberShop",
      "@id": `${siteUrl}/#barbershop`,
      name: "Barcelona Barber",
      image: `${siteUrl}/silla.png`,
      url: siteUrl,
      description: BOOKSY_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle Ejemplo, 123",
        addressLocality: "Barcelona",
        postalCode: "08000",
        addressCountry: "ES",
      },
      areaServed: ["Barcelona", "Zona Centro"],
      sameAs: [BOOKSY_URL, "https://www.google.com/maps/search/Barcelona+Barber"],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: BOOKSY_RATING,
        reviewCount: BOOKSY_REVIEW_COUNT,
      },
      makesOffer: {
        "@type": "Offer",
        url: BOOKSY_URL,
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Barcelona Barber",
      inLanguage: "es",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: getLocalFaq("es").map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}
