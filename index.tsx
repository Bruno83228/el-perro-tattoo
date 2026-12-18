import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, MessageCircle, X } from "lucide-react";
import logo from "@/assets/brand-logo.webp.asset.json";
import w1 from "@/assets/works/work1.jpg.asset.json";
import w2 from "@/assets/works/work2.jpg.asset.json";
import w3 from "@/assets/works/work3.jpg.asset.json";
import w4 from "@/assets/works/work4.jpg.asset.json";
import w5 from "@/assets/works/work5.jpg.asset.json";
import w6 from "@/assets/works/work6.jpg.asset.json";
import w7 from "@/assets/works/work7.jpg.asset.json";
import w8 from "@/assets/works/work8.jpg.asset.json";
import w9 from "@/assets/works/work9.jpg.asset.json";
import w10 from "@/assets/works/work10.jpg.asset.json";
import colibri from "@/assets/works/colibri.jpg.asset.json";
import faro from "@/assets/works/faro.jpg.asset.json";
import espalda from "@/assets/works/espalda.jpg.asset.json";
import { Reviews } from "@/components/site/Reviews";

const WHATSAPP = "https://wa.me/5492613058728?text=" + encodeURIComponent("¡Hola! Quiero consultar por un tatuaje.");
const INSTAGRAM = "https://www.instagram.com/elperrotattomendoza/";

const works = [
  { src: w4.url, title: "Leopardo y flores" },
  { src: w2.url, title: "León y cachorros" },
  { src: w5.url, title: "Deadpool a color" },
  { src: w6.url, title: "Virgen y paloma" },
  { src: w10.url, title: "Cristo realista" },
  { src: w3.url, title: "Familia en el muelle" },
  { src: w1.url, title: "Mate 1962" },
  { src: w8.url, title: "Reloj y paloma" },
  { src: w7.url, title: "Ojo de reptil" },
  { src: w9.url, title: "Mirada" },
  { src: colibri.url, title: "Colibrí a color" },
  { src: faro.url, title: "Faro y tormenta" },
  { src: espalda.url, title: "Looney Tunes en espalda" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "El Perro Tattoo — Tatuajes en Mendoza" },
      { name: "description", content: "Portfolio de El Perro Tattoo: realismo, blackwork y color en Dorrego, Guaymallén, Mendoza. Reservá tu turno por WhatsApp." },
      { property: "og:title", content: "El Perro Tattoo — Tatuajes en Mendoza" },
      { property: "og:description", content: "Realismo, blackwork y color en Guaymallén, Mendoza." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : works[open];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#inicio" className="flex items-center gap-2"><img src={logo.url} alt="El Perro Tattoo" className="h-11 w-auto mix-blend-lighten" /></a>
          <nav className="hidden gap-8 text-xs font-semibold tracking-[0.2em] uppercase md:flex">
            <a href="#trabajos" className="hover:text-primary">Trabajos</a>
            <a href="#resenas" className="hover:text-primary">Reseñas</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <div className="absolute inset-0 grid grid-cols-3 opacity-25 md:grid-cols-5">
          {works.slice(0, 5).map((w, i) => <img key={w.src} src={w.src} alt="" fetchPriority={i < 2 ? "high" : "auto"} className={`h-full w-full object-cover grayscale ${i > 2 ? "hidden md:block" : ""}`} />)}
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_75%)]" />
        <div className="relative mx-auto max-w-6xl px-5 text-center">
          <img src={logo.url} alt="Logo El Perro Tattoo" fetchPriority="high" className="mx-auto aspect-[13/10] w-64 object-contain mix-blend-lighten md:w-80" />
          <h1 className="mt-6 font-display text-5xl leading-none tracking-wide uppercase md:text-8xl">Tinta que <span className="text-fire">cuenta historias</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">Realismo, blackwork y color. Cada diseño es único y hecho a tu medida en el corazón de Guaymallén, Mendoza.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 font-display tracking-widest text-primary-foreground uppercase shadow-glow"><MessageCircle size={18} /> Escribime por WhatsApp</a>
            <a href="#trabajos" className="rounded-sm border border-accent px-6 py-3.5 font-display tracking-widest text-accent uppercase hover:bg-accent hover:text-accent-foreground">Ver trabajos</a>
          </div>
        </div>
      </section>

      <section id="trabajos" className="mx-auto max-w-6xl px-5 py-24">
        <p className="font-script text-3xl text-accent">portfolio</p>
        <h2 className="font-display text-5xl tracking-wide uppercase md:text-6xl">Trabajos <span className="text-primary">realizados</span></h2>
        <div className="mt-12 columns-2 gap-4 md:columns-3">
          {works.map((w, i) => (
            <button key={w.src} onClick={() => setOpen(i)} className="group relative mb-4 block w-full overflow-hidden rounded-sm border border-border break-inside-avoid">
              <img src={w.src} alt={w.title} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent p-4 text-left font-display tracking-wider uppercase opacity-0 transition group-hover:opacity-100">{w.title}</span>
            </button>
          ))}
        </div>
      </section>

      {current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4" onClick={() => setOpen(null)} role="dialog" aria-label={current.title}>
          <button className="absolute right-5 top-5 text-foreground hover:text-primary" aria-label="Cerrar"><X size={32} /></button>
          <img src={current.src} alt={current.title} className="max-h-[90vh] max-w-full rounded-sm" />
        </div>
      )}

      <section id="resenas" className="border-y border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-script text-3xl text-accent">opiniones</p>
          <h2 className="mb-12 font-display text-5xl tracking-wide uppercase md:text-6xl">Lo que dicen <span className="text-primary">los clientes</span></h2>
          <ClientOnly fallback={<p className="text-muted-foreground">Cargando reseñas...</p>}><Reviews /></ClientOnly>
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <img src={logo.url} alt="" className="mx-auto mb-4 h-16 mix-blend-lighten" />
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="mb-3 inline-flex items-center gap-2 hover:text-primary"><Instagram size={16} /> @elperrotattomendoza</a>
        <p>© {new Date().getFullYear()} El Perro Tattoo · Mendoza, Argentina</p>
      </footer>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-glow"><MessageCircle /></a>
    </div>
  );
}
