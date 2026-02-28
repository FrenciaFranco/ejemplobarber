"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { LiquidMetal } from "@paper-design/shaders-react";
import { BOOKSY_URL } from "@/lib/booksy";
import { usePreferences } from "@/components/PreferencesProvider";
import heroCover from "../../images/ff6ecd98-a0b4-4b8e-bb95-7d32fdf58ede.png";

export function Hero() {
    const { language } = usePreferences();
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0 }
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    const copy = language === "en"
        ? {
            titleTop: "Barcelona Barber",
            subtitle: (
                <>
                    <p>Demo content ready to adapt for any barbershop.</p>
                    <p className="text-neutral-200 font-normal mt-2">Example address: Calle Ejemplo 123, Barcelona.</p>
                    <p className="mt-2">Editable services, photos, reviews, and booking links.</p>
                    <p className="text-neutral-100 text-lg md:text-xl font-normal mt-4">Use this layout as your sales template.</p>
                </>
            ),
            reserve: "Book appointment",
            prices: "View services and prices",
        }
            : language === "ca"
            ? {
                titleTop: "Barcelona Barber",
                subtitle: (
                    <>
                        <p>Contingut de demo preparat per adaptar a qualsevol barberia.</p>
                        <p className="text-neutral-200 font-normal mt-2">Adreca d'exemple: Carrer Exemple 123, Barcelona.</p>
                        <p className="mt-2">Serveis, fotos, ressenyes i enllacos editables.</p>
                        <p className="text-neutral-100 text-lg md:text-xl font-normal mt-4">Fes-la servir com a plantilla comercial.</p>
                    </>
                ),
                reserve: "Reservar cita",
                prices: "Veure serveis i preus",
            }
            : {
                titleTop: "Barcelona Barber",
                subtitle: (
                    <>
                        <p>Contenido de demo listo para adaptar a cualquier barberia.</p>
                        <p className="text-neutral-200 font-normal mt-2">Direccion de ejemplo: Calle Ejemplo 123, Barcelona.</p>
                        <p className="mt-2">Servicios, fotos, resenas y enlaces totalmente editables.</p>
                        <p className="text-neutral-100 text-lg md:text-xl font-normal mt-4">Usala como plantilla para vender a barberias.</p>
                    </>
                ),
                reserve: "Reservar cita",
                prices: "Ver servicios y precios",
            };

    return (
        <section ref={sectionRef} className="relative w-full min-h-screen flex items-center justify-center overflow-hidden text-white bg-neutral-950">
            <div aria-hidden className="pointer-events-none absolute inset-0 z-0 hidden md:block">
                <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
                    <div
                        style={{
                            width: 480,
                            height: 320,
                            transform: "scale(5)",
                            transformOrigin: "center center",
                            willChange: "transform",
                        }}
                    >
                        <LiquidMetal
                            style={{ width: "100%", height: "100%", opacity: 0.5 }}
                            colorBack="hsl(0, 0%, 0%, 0)"
                            colorTint="hsl(29, 77%, 49%)"
                            repetition={2}
                            softness={0.9}
                            shiftRed={0.05}
                            shiftBlue={0.05}
                            distortion={0.03}
                            contour={0.4}
                            shape="metaballs"
                            offsetX={0}
                            offsetY={0}
                            scale={1}
                            rotation={25}
                            speed={isVisible ? 0.3 : 0}
                        />
                    </div>
                </div>
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(900px_500px_at_10%_10%,rgba(0,0,0,0.65),transparent_70%),radial-gradient(700px_400px_at_90%_80%,rgba(18,18,18,0.7),transparent_70%),linear-gradient(180deg,rgba(10,10,10,0.94)_0%,rgba(12,12,12,0.82)_100%)]" />

            <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight mb-6"
                        >
                            {copy.titleTop}
                        </motion.h1>

                        {/* Subheadline */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="text-base md:text-lg lg:text-xl text-neutral-300 max-w-2xl mb-12 font-light tracking-wide flex flex-col gap-1.5"
                        >
                            {copy.subtitle}
                        </motion.div>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        >
                            <a
                                href={BOOKSY_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-neutral-900 px-6 py-3 md:px-8 md:py-4 rounded-none font-medium text-base md:text-lg hover:bg-neutral-200 transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
                            >
                                {copy.reserve}
                            </a>
                            <a
                                href="#servicios"
                                className="bg-transparent border border-white/35 text-white px-6 py-3 md:px-8 md:py-4 rounded-none font-medium text-base md:text-lg hover:bg-white/10 transition-colors w-full sm:w-auto"
                            >
                                {copy.prices}
                            </a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="relative h-[420px] md:h-[560px] overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.65)] border border-white/20"
                    >
                        <img
                            src={heroCover.src}
                            alt="Interior de Barcelona Barber"
                            className="h-full w-full object-cover"
                            loading="eager"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,transparent_42%,rgba(0,0,0,0.52)_100%)]" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
