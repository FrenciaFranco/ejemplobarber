"use client";

import { Instagram } from "lucide-react";
import { BOOKSY_URL } from "@/lib/booksy";
import { usePreferences } from "@/components/PreferencesProvider";

export function Footer() {
    const currentYear = new Date().getFullYear();
    const { language } = usePreferences();
    const copy = language === "en"
        ? {
            brand: "Barcelona Barber is a demo website template to present services, visual style, and booking flow for any barbershop.",
            visitUs: "Visit us",
            schedule: "Hours",
            checkBooksy: "Check on Booksy.",
            seeHours: "View hours",
            pages: "Pages",
            services: "Services",
            style: "Style",
            reviews: "Reviews",
            location: "Location",
            rights: "All rights reserved.",
            terms: "Terms",
            privacy: "Privacy",
            localPage1: "Barcelona barbershop",
            localPage2: "Neighborhood example",
        }
        : language === "ca"
            ? {
                brand: "Barcelona Barber es una plantilla demo per mostrar serveis, estil visual i reserva a qualsevol barberia.",
                visitUs: "Visita'ns",
                schedule: "Horaris",
                checkBooksy: "Consulta-ho a Booksy.",
                seeHours: "Veure horaris",
                pages: "Pagines",
                services: "Serveis",
                style: "Estil",
                reviews: "Ressenyes",
                location: "Ubicacio",
                rights: "Tots els drets reservats.",
                terms: "Termes",
                privacy: "Privacitat",
                localPage1: "Barberia Barcelona",
                localPage2: "Barri d'exemple",
            }
            : {
                brand: "Barcelona Barber es una plantilla demo para mostrar servicios, estilo visual y reserva para cualquier barberia.",
                visitUs: "Visitanos",
                schedule: "Horarios",
                checkBooksy: "Consultar en Booksy.",
                seeHours: "Ver horarios",
                pages: "Paginas",
                services: "Servicios",
                style: "Estilo",
                reviews: "Resenas",
                location: "Ubicacion",
                rights: "Todos los derechos reservados.",
                terms: "Terminos",
                privacy: "Privacidad",
                localPage1: "Barberia Barcelona",
                localPage2: "Barrio ejemplo",
            };

    return (
        <footer className="bg-[linear-gradient(180deg,#f4f4f4_0%,#eceff2_100%)] text-neutral-600 border-t border-neutral-300 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between gap-12">
                {/* Brand */}
                <div className="md:w-1/3 flex flex-col items-start text-left">
                    <span className="text-2xl font-serif font-bold tracking-tighter text-neutral-900 mb-6">
                        BARCELONA <span className="text-neutral-600 font-sans text-lg font-normal">Barber</span>
                    </span>
                    <p className="font-light leading-relaxed mb-6 max-w-[80%] text-sm">
                        {copy.brand}
                    </p>
                    <a
                        href={BOOKSY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-neutral-900 hover:text-neutral-600 transition-colors"
                    >
                        <Instagram size={20} />
                        <span className="text-sm font-medium tracking-wide">Booksy link (editable)</span>
                    </a>
                </div>

                {/* Info/Links */}
                <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-neutral-900 font-semibold uppercase tracking-widest text-xs mb-2">{copy.visitUs}</h4>
                        <span className="font-light leading-relaxed">
                            Calle Ejemplo, 123<br />
                            08000, Barcelona
                        </span>
                        <a
                            href="https://www.google.com/maps/search/Barcelona+Barber"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-900 hover:underline w-fit mt-2"
                        >
                            Google Maps
                        </a>
                    </div>

                    <div className="flex flex-col gap-4 text-left">
                        <h4 className="text-neutral-900 font-semibold uppercase tracking-widest text-xs mb-2">{copy.schedule}</h4>
                        <span className="font-light">
                            {copy.checkBooksy}
                        </span>
                        <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer" className="text-neutral-900 underline font-medium hover:text-neutral-600 w-fit">{copy.seeHours}</a>
                    </div>

                    <div className="flex flex-col gap-4 text-left">
                        <h4 className="text-neutral-900 font-semibold uppercase tracking-widest text-xs mb-2">{copy.pages}</h4>
                        <a href="#servicios" className="hover:text-neutral-900 transition-colors w-fit">{copy.services}</a>
                        <a href="#estilo" className="hover:text-neutral-900 transition-colors w-fit">{copy.style}</a>
                        <a href="#resenas" className="hover:text-neutral-900 transition-colors w-fit">{copy.reviews}</a>
                        <a href="#ubicacion" className="hover:text-neutral-900 transition-colors w-fit">{copy.location}</a>
                        <a href="#faq" className="hover:text-neutral-900 transition-colors w-fit">FAQ</a>
                        <a href="/barberia-barcelona" className="hover:text-neutral-900 transition-colors w-fit">{copy.localPage1}</a>
                        <a href="/barberia-meridiana-ciutadella" className="hover:text-neutral-900 transition-colors w-fit">{copy.localPage2}</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-neutral-300 flex flex-col md:flex-row justify-between items-center text-xs font-light tracking-wide gap-4">
                <span>&copy; {currentYear} Barcelona Barber. {copy.rights}</span>
                <div className="flex bg-white p-1 rounded-full px-4 gap-4 text-neutral-500 border border-neutral-300">
                    <a href="#" className="hover:text-neutral-900 transition-colors">{copy.terms}</a>
                    <a href="#" className="hover:text-neutral-900 transition-colors">{copy.privacy}</a>
                </div>
            </div>
        </footer>
    );
}
