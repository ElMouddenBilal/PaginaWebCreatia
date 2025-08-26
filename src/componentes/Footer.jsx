import React from "react";
import Logo from "../assets/LogoNeutroBlanco-Horizontal.png";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // Fallback: si no existe el id, dejamos el hash por si se carga después
      window.location.hash = id;
    }
  };

  return (
    <footer
      className="
        relative mt-14 sm:mt-20
        supports-[overflow:clip]:[overflow-x:clip] overflow-x-hidden
        bg-transparent
        pb-8 sm:pb-10 md:pb-12
      "
      aria-label="Pie de página"
    >
      {/* línea superior sutil */}
      <div className="h-px w-full bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-cyan-500/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 md:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          {/* Col 1: Marca */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <img
                src={Logo}
                alt="Logo Creatia"
                className="h-10 sm:h-12 w-auto block select-none"
                draggable={false}
              />
            </div>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-300/90 leading-relaxed max-w-md">
              Experiencias digitales claras, rápidas y enfocadas en resultados.
            </p>
          </div>

          {/* Col 2: Enlaces rápidos (scroll suave a secciones) */}
          <nav className="min-w-0" aria-label="Enlaces rápidos">
            <h4 className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("hero");
                  }}
                  className="
                    text-gray-300 hover:text-white
                    transition-colors duration-200
                    inline-flex items-center gap-2
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded
                    text-sm sm:text-base
                  "
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("about");
                  }}
                  className="
                    text-gray-300 hover:text-white
                    transition-colors duration-200
                    inline-flex items-center gap-2
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded
                    text-sm sm:text-base
                  "
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#proyectos"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("proyectos");
                  }}
                  className="
                    text-gray-300 hover:text-white
                    transition-colors duration-200
                    inline-flex items-center gap-2
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded
                    text-sm sm:text-base
                  "
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                  Proyectos
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contacto");
                  }}
                  className="
                    text-gray-300 hover:text-white
                    transition-colors duration-200
                    inline-flex items-center gap-2
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded
                    text-sm sm:text-base
                  "
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
                  Contacto
                </a>
              </li>
            </ul>
          </nav>

          {/* Col 3: CTA + legales */}
          <div className="min-w-0">
            <h4 className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4">
              ¿Empezamos tu proyecto?
            </h4>
            <p className="text-sm sm:text-base text-gray-300/90 leading-relaxed max-w-md">
              Cuéntanos lo que necesitas y te proponemos un plan claro y accionable.
            </p>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contacto");
              }}
              className="
                mt-5 inline-flex items-center justify-center
                bg-gradient-to-r from-indigo-500 to-purple-600
                text-white font-medium
                rounded-xl px-5 py-2.5
                hover:from-indigo-600 hover:to-purple-700
                transition-all duration-200
                shadow-lg hover:shadow-xl
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40
              "
            >
              Contacto
            </a>

            {/* detalle visual */}
            <div className="mt-6 h-px w-full bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-indigo-500/20" />

            {/* Legales */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
              <a
                href="/aviso-legal"
                className="text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
              >
                Aviso Legal
              </a>
              <a
                href="/politica-de-privacidad"
                className="text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
              >
                Política de Privacidad
              </a>
              <a
                href="/politica-de-cookies"
                className="text-gray-400 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
              >
                Política de Cookies
              </a>
            </div>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-gray-400/90">
            © {year} Creatia — Todos los derechos reservados.
          </p>
          <div className="text-xs sm:text-sm text-gray-400/80">
            <span className="mr-2">Hecho con</span>
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-semibold">
              cuidado y rendimiento
            </span>
          </div>
        </div>
      </div>

      {/* safe-area opcional para móviles con notch */}
      <div className="pb-[env(safe-area-inset-bottom)]" />
    </footer>
  );
};

export default Footer;
