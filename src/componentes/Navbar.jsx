import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../assets/LogoNeutroBlanco-Horizontal.png";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Detecta scroll para estilo "glass"
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cierra menú al cambiar a viewport >= md
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => {
      if (e.matches) setIsMenuOpen(false);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Cierra con click fuera y con Escape
  useEffect(() => {
    const onClickOutside = (e) => {
      if (!isMenuOpen) return;
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !buttonRef.current?.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  // Bloquea scroll del body cuando el menú está abierto (mobile)
  useEffect(() => {
    if (isMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => (document.body.style.overflow = prev);
    }
  }, [isMenuOpen]);

  // Scroll a secciones (soporta páginas legales)
  const scrollToSection = (sectionId) => {
    const isHome = location.pathname === "/";
    setIsMenuOpen(false);

    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) {
        const nav = document.querySelector(
          'nav[aria-label="Barra de navegación principal"]'
        );
        const offset = (nav ? nav.getBoundingClientRect().height : 64) + 16;
        const y = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      } else {
        window.location.hash = sectionId;
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <nav
      className={`fixed top-2 sm:top-4 inset-x-0 z-50 transition-all duration-300 supports-[overflow:clip]:[overflow-x:clip] overflow-x-hidden`}
      aria-label="Barra de navegación principal"
    >
      <div className="mx-auto w-[94%] sm:w-11/12 max-w-6xl">
        <div
          className={`border rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3 shadow-2xl transition-colors duration-300 
          ${
            isScrolled
              ? "bg-black/30 border-white/10 backdrop-blur-xl"
              : "bg-black/20 border-white/10 backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center justify-between h-12 sm:h-14">
            {/* Logo */}
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg"
              aria-label="Ir al inicio"
            >
              <img
                src={Logo}
                alt="Logo Creatia"
                className="h-8 sm:h-10 w-auto select-none"
                draggable={false}
              />
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center gap-2 lg:gap-6">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-white/80 hover:text-white transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Inicio
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-white/80 hover:text-white transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Sobre Nosotros
                </button>
                <button
                  onClick={() => scrollToSection("proyectos")}
                  className="text-white/80 hover:text-white transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Proyectos
                </button>
              </div>
            </div>

            {/* Contact Button (desktop) */}
            <div className="hidden md:flex items-center flex-shrink-0">
              <button
                onClick={() => scrollToSection("contacto")}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 lg:px-6 py-2.5 rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                Contacto
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                ref={buttonRef}
                onClick={() => setIsMenuOpen((v) => !v)}
                className="text-white/90 hover:text-white transition-colors duration-200 p-2 rounded-lg hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            id="mobile-menu"
            ref={menuRef}
            className={`md:hidden overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-out 
              ${
                isMenuOpen
                  ? "max-h-[420px] opacity-100 mt-2"
                  : "max-h-0 opacity-0 mt-0"
              }`}
          >
            <div className="flex flex-col items-stretch gap-2 px-3 sm:px-4 py-4 sm:py-6 bg-black/55 backdrop-blur-xl border-t border-white/10 rounded-b-2xl">
              <button
                onClick={() => scrollToSection("hero")}
                className="w-full py-3 text-center text-white/90 hover:text-white font-medium rounded-lg hover:bg-white/10 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="w-full py-3 text-center text-white/90 hover:text-white font-medium rounded-lg hover:bg-white/10 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Sobre Nosotros
              </button>
              <button
                onClick={() => scrollToSection("proyectos")}
                className="w-full py-3 text-center text-white/90 hover:text-white font-medium rounded-lg hover:bg-white/10 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Proyectos
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="w-full py-3 text-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-xl hover:from-indigo-600 hover:to-purple-700 shadow-md hover:shadow-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                Contacto
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
