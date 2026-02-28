export const BOOKSY_URL = "https://booksy.com/";
export const BOOKSY_SERVICE_URLS: Record<string, string> = {
  "Corte + Barba Express": BOOKSY_URL,
  "Corte + Barba Completa": BOOKSY_URL,
  "Corte + Barba Completa + Limpieza facial": BOOKSY_URL,
  "Combo Total": BOOKSY_URL,
  "Corte de cabello": BOOKSY_URL,
  "Corte Premium": BOOKSY_URL,
  "Corte + Limpieza facial": BOOKSY_URL,
  "Corte jubilado": BOOKSY_URL,
  "Barba Completa": BOOKSY_URL,
  "Barba Express": BOOKSY_URL,
  "Afeitado tradicional": BOOKSY_URL,
  "Perfilado de barba premium": BOOKSY_URL,
  Cejas: BOOKSY_URL,
  "Depilacion con cera": BOOKSY_URL,
  "Depilacion nariz": BOOKSY_URL,
  "Depilacion orejas": BOOKSY_URL,
};

export function getBooksyServiceUrl(serviceName: string) {
  return BOOKSY_SERVICE_URLS[serviceName] ?? BOOKSY_URL;
}

export const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/Barcelona+Barber";
export const GOOGLE_PLACE_ID = "EXAMPLE_PLACE_ID";
export const GOOGLE_MAPS_COORDINATES = "41.3851,2.1734";

export const BOOKSY_RATING = "4.9";
export const BOOKSY_REVIEW_COUNT = 120;
export const GOOGLE_RATING = "4.8";

export const BOOKSY_DESCRIPTION =
  "Plantilla de ejemplo para barberia en Barcelona con reserva online 24/7, servicios de corte y barba, y valoraciones de clientes.";

export const BOOKSY_GALLERY_IMAGES = [
  "https://www.menshairstylestoday.com/wp-content/uploads/2020/04/Bald-Drop-Fade.jpg",
  "https://www.menshairstylestoday.com/wp-content/uploads/2020/04/Blurry-Fade.jpg",
  "https://www.menshairstylestoday.com/wp-content/uploads/2020/04/Burst-Fade-Mullet.jpg",
  "https://www.menshairstylestoday.com/wp-content/uploads/2020/04/Comb-Over-Taper-Fade.jpg",
  "https://www.menshairstylestoday.com/wp-content/uploads/2020/04/Buzz-Cut-Skin-Fade.jpg",
];

export const BOOKSY_BARBERS = [
  {
    name: "Alex",
    role: "Barbero",
    badge: "Top",
    experience: "8 anos de experiencia",
    details: "Especialista en fades, corte clasico y asesoria de estilo personalizada.",
    image: "https://picsum.photos/seed/barber-alex/600/600",
  },
  {
    name: "Marco",
    role: "Barbero",
    badge: "",
    experience: "6 anos de experiencia",
    details: "Enfoque en barba, perfilados precisos y acabados limpios.",
    image: "https://picsum.photos/seed/barber-marco/600/600",
  },
];

export interface ReviewItem {
  name: string;
  barber: string;
  source: "Booksy" | "Google Maps";
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    name: "Cliente A.",
    barber: "Alex",
    source: "Booksy",
    text: "Servicio puntual y muy buen corte. Repetire seguro.",
  },
  {
    name: "Cliente B.",
    barber: "Marco",
    source: "Google Maps",
    text: "Local cuidado, buen ambiente y gran trato desde que entras.",
  },
  {
    name: "Cliente C.",
    barber: "Alex",
    source: "Booksy",
    text: "Fade limpio y asesoramiento acertado para mi tipo de pelo.",
  },
  {
    name: "Cliente D.",
    barber: "Marco",
    source: "Google Maps",
    text: "Muy recomendable para corte y barba en una sola sesion.",
  },
  {
    name: "Cliente E.",
    barber: "Alex",
    source: "Booksy",
    text: "Reserva facil y resultado consistente en cada visita.",
  },
  {
    name: "Cliente F.",
    barber: "Marco",
    source: "Booksy",
    text: "Barba perfilada al detalle, justo como la pedi.",
  },
  {
    name: "Cliente G.",
    barber: "Alex",
    source: "Google Maps",
    text: "Perfecto para quien busca imagen cuidada sin perder tiempo.",
  },
];
