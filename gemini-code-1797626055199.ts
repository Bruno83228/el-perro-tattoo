import { useState } from "react";
import { Instagram, MessageCircle, X } from "lucide-react";

const WHATSAPP =
  "https://wa.me/5492613058728?text=" +
  encodeURIComponent("¡Hola! Quiero consultar por un tatuaje.");
const INSTAGRAM = "https://www.instagram.com/elperrotattomendoza/";
const LOGO_URL = "/brand-logo.jpg";

const works = [
  { src: "/works/leopardo-flores.jpg", title: "Leopardo y flores" },
  { src: "/works/virgen-paloma.jpg", title: "Virgen y paloma" },
  { src: "/works/deadpool.jpg", title: "Deadpool a color" },
  { src: "/works/cristo-realista.jpg", title: "Cristo realista" },
  { src: "/works/familia-muelle.jpg", title: "Familia en el muelle" },
  { src: "/works/paloma-reloj.jpg", title: "Paloma, reloj y rosa" },
  { src: "/works/mirada.jpg", title: "Mirada" },
  { src: "/works/colibri-color.jpg", title: "Colibrí a color" },
  { src: "/works/faro-tormenta.jpg", title: "Faro y tormenta" },
];

const reviews = [
  {
    name: "Martín G.",
    detail: "Realismo en antebrazo",
    quote: "Tremendo nivel de detalle y sombra. La sesión fue súper cómoda.",
  },
  {
    name: "Lucía R.",
    detail: "Colibrí a color",
    quote: "Captó la idea al toque y los colores quedaron impecables.",
  },
  {
    name: "Diego S.",
    detail: "Faro y tormenta",
    quote: "Muy buena higiene, paciencia para diseñar y resultado de primera.",
  },
];

export default function App() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : works[open];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-amber-500 selection:text-zinc-950">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#inicio" className="flex items-center gap-2">
            <img
              src={LOGO_URL}
              alt="El Perro Tattoo"
              className="h-11 w-auto object-contain mix-blend-lighten"
            />
          </a>
          <nav className="hidden gap-8 text-xs font-semibold uppercase tracking-[0.2em] md:flex">
            <a href="#trabajos" className="transition hover:text-amber-400">
              Trabajos
            </a>
            <a href="#resenas" className="transition hover:text-amber-400">
              Reseñas
            </a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden pt-20"
      >
        <div className="absolute inset-0 grid grid-cols-3 opacity-25 md:grid-cols-5">
          {works.slice(0, 5).map((w, i) => (
            <img
              key={w.src}
              src={w.src}
              alt=""
              fetchPriority={i < 2 ? "high" : "auto"}
              className={`h-full w-full object-cover grayscale ${
                i > 2 ? "hidden md:block" : ""
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#09090b_78%)]" />

        <div className="relative mx-auto max-w-6xl px-5 text-center">
          <img
            src={LOGO_URL}
            alt="Logo El Perro Tattoo"
            fetchPriority="high"
            className="mx-auto aspect-[13/10] w-64 object-contain mix-blend-lighten md:w-80"
          />
          <h1 className="mt-6 text-5xl font-black uppercase leading-none tracking-wide md:text-8xl">
            Tinta que{" "}
            <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              cuenta historias
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-zinc-300">
            Realismo, blackwork y color. Cada diseño es único y hecho a tu medida
            en el corazón de Guaymallén, Mendoza.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-amber-500 px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-zinc-950 shadow-[0_0_25px_rgba(245,158,11,0.35)] transition hover:bg-amber-400"
            >
              <MessageCircle size={18} /> Escribime por WhatsApp
            </a>
            <a
              href="#trabajos"
              className="rounded-sm border border-amber-400/80 px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-amber-300 transition hover:bg-amber-400 hover:text-zinc-950"
            >
              Ver trabajos
            </a>
          </div>
        </div>
      </section>

      <section id="trabajos" className="mx-auto max-w-6xl px-5 py-24">
        <p className="text-sm font-semibold italic tracking-widest text-amber-400">
          portfolio
        </p>
        <h2 className="text-5xl font-black uppercase tracking-wide md:text-6xl">
          Trabajos <span className="text-amber-500">realizados</span>
        </h2>

        <div className="mt-12 columns-2 gap-4 md:columns-3">
          {works.map((w, i) => (
            <button
              key={w.src}
              onClick={() => setOpen(i)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-sm border border-zinc-800 bg-zinc-900"
            >
              <img
                src={w.src}
                alt={w.title}
                loading="lazy"
                className="w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 text-left text-sm font-bold uppercase tracking-wider text-white opacity-0 transition group-hover:opacity-100">
                {w.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-label={current.title}
        >
          <button
            className="absolute right-5 top-5 text-zinc-200 hover:text-amber-400"
            aria-label="Cerrar"
          >
            <X size={32} />
          </button>
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[90vh] max-w-full rounded-sm object-contain"
          />
        </div>
      )}

      <section
        id="resenas"
        className="border-y border-zinc-800 bg-zinc-900/40 py-24"
      >
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold italic tracking-widest text-amber-400">
            opiniones
          </p>
          <h2 className="mb-12 text-5xl font-black uppercase tracking-wide md:text-6xl">
            Lo que dicen <span className="text-amber-500">los clientes</span>
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <article
                key={r.name}
                className="rounded-sm border border-zinc-800 bg-[#09090b]/80 p-6"
              >
                <p className="text-sm leading-relaxed text-zinc-200">
                  “{r.quote}”
                </p>
                <p className="mt-4 text-sm font-bold uppercase tracking-wider text-amber-400">
                  {r.name}
                </p>
                <p className="text-xs text-zinc-400">{r.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-10 text-center text-sm text-zinc-400">
        <img
          src={LOGO_URL}
          alt=""
          className="mx-auto mb-4 h-16 object-contain mix-blend-lighten"
        />
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 inline-flex items-center gap-2 transition hover:text-amber-400"
        >
          <Instagram size={16} /> @elperrotattomendoza
        </a>
        <p>© {new Date().getFullYear()} El Perro Tattoo · Mendoza, Argentina</p>
      </footer>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-zinc-950 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition hover:bg-amber-400"
      >
        <MessageCircle />
      </a>
    </div>
  );
}