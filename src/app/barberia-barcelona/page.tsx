import type { Metadata } from "next";
import Link from "next/link";
import { BOOKSY_URL } from "@/lib/booksy";

export const metadata: Metadata = {
  title: "Barberia y peluqueria en Barcelona",
  description:
    "Barcelona Barber es una plantilla de ejemplo para barberia y peluqueria en Barcelona con reserva online.",
  keywords: [
    "barberia en barcelona",
    "peluqueria en barcelona",
    "corte y barba en barcelona",
    "barberia gracia",
    "reserva barberia booksy",
  ],
  alternates: {
    canonical: "/barberia-barcelona",
  },
};

export default function BarberiaBarcelonaPage() {
  return (
    <main className="min-h-screen marble-section text-neutral-900">
      <section className="max-w-5xl mx-auto px-6 md:px-12 py-28 md:py-36">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-4">Barcelona Barber Template</p>
        <h1 className="font-serif text-4xl md:text-6xl leading-tight tracking-tight mb-6">
          Barberia y peluqueria en Barcelona para corte y barba
        </h1>
        <p className="text-lg text-neutral-700 max-w-3xl leading-relaxed mb-10">
          Si buscas una demo para presentar barberias en Barcelona, Barcelona Barber incluye corte, barba, asesoria de estilo,
          reservas online, resenas y galerias listas para personalizar,
          rapida y sin improvisaciones.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <a
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-neutral-900 px-6 py-3 font-medium hover:bg-neutral-200 transition-colors"
          >
            Reservar corte o barba en Booksy
          </a>
          <Link
            href="/"
            className="border border-neutral-300 px-6 py-3 font-medium hover:bg-white/70 transition-colors"
          >
            Ver web principal
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-2xl border border-neutral-300 bg-white/70 p-6">
            <h2 className="font-serif text-2xl mb-3">Corte en Barcelona</h2>
            <p className="text-neutral-700 leading-relaxed">
              Corte clasico, moderno y personalizado segun rostro, textura y estilo de vida. La idea es que salgas con un look
              limpio y facil de mantener.
            </p>
          </article>

          <article className="rounded-2xl border border-neutral-300 bg-white/70 p-6">
            <h2 className="font-serif text-2xl mb-3">Barba con precision</h2>
            <p className="text-neutral-700 leading-relaxed">
              Perfilado, volumen y simetria para una barba equilibrada. Trabajamos desde barba express hasta servicios completos
              de corte + barba.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
