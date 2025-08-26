// src/components/Proyectos.jsx
import React from "react";

// Imágenes principales
import HeroLandingArabe from "../assets/HeroLandingArabe.png";
import HeroLandingAbogado from "../assets/HeroLandingAbogado.png";

// Otras imágenes para marquee
import HeroAprenderLandingArabe from "../assets/HeroAprenderLandingArabe.png";
import HeroAprenderLandingAbogado from "../assets/HeroAprenderLandingAbogado.png";
import LandingCursoADobleShots from "../assets/LandingCursoIADobleShots.png";
import LandingCursoAHeroShots from "../assets/LandingCursoIAHeroShots.png";
import LandingAbogadoHeroDobleShots from "../assets/LandingAbogadoHeroDobleShots.png";
import LandingAbogadoHeroShots from "../assets/LandingAbogadoHeroShots.png";

const CARDS = [
  {
    title: "Curso de Árabe",
    tag: "Educación",
    desc: "Landing moderna para aprender árabe con un método auténtico.",
    image: HeroLandingArabe,
    url: "https://landing-curso-arabe-g0acf2b5q-bilals-projects-d38e64a8.vercel.app/",
  },
  {
    title: "LegalCommunity",
    tag: "Legal",
    desc: "Landing profesional para una comunidad privada de abogados.",
    image: HeroLandingAbogado,
    url: "https://landing-page-abogado-a30llyoul-bilals-projects-d38e64a8.vercel.app/",
  },
];

const MARQUEE_IMAGES = [
  HeroLandingArabe,
  HeroAprenderLandingArabe,
  LandingCursoAHeroShots,
  LandingCursoADobleShots,
  HeroLandingAbogado,
  HeroAprenderLandingAbogado,
  LandingAbogadoHeroShots,
  LandingAbogadoHeroDobleShots,
];

const Proyectos = () => {
  return (
    <section
      id="proyectos"
      // 👇 Fondo transparente, no su propio gradient
      className="relative px-4 sm:px-6 lg:px-8 py-16 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <header className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full bg-white/5 border border-white/10 text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Proyectos destacados
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Anuncios y lanzamientos
          </h2>
          <p className="mt-2 text-slate-400">Últimos proyectos ficticios desarrollados.</p>
        </header>

        {/* === 2 CARDS === */}
        <div className="grid gap-10 md:grid-cols-2">
          {CARDS.map((p, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_90px_rgba(0,0,0,0.6)]"
            >
              {/* Imagen */}
              <img
                src={p.image}
                alt={p.title}
                className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Overlay degradado */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Contenido */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-flex items-center px-2 py-1 text-[11px] font-semibold uppercase tracking-wide bg-amber-400/90 text-slate-900 rounded-md">
                  {p.tag}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white drop-shadow">{p.title}</h3>
                <p className="text-slate-300 text-sm mb-3">{p.desc}</p>

                {/* Botón visitar */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-md hover:bg-amber-300 transition"
                >
                  Visitar demo
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>

                {/* Aviso ficticio */}
                <p className="mt-3 text-[11px] text-slate-400 italic">
                  ⚠️ Proyecto ficticio de demostración
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* === Marquee === */}
        <div className="mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,black,transparent)]">
          <div className="flex gap-6 animate-[marquee_30s_linear_infinite]">
            {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((src, i) => (
              <img
                key={`marq-${i}`}
                src={src}
                alt="preview proyecto"
                className="h-28 sm:h-32 rounded-xl border border-white/10 shadow-lg object-cover hover:scale-[1.05] transition-transform duration-300"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Animación marquee */}
      <style>{`
        @keyframes marquee { 
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Proyectos;
