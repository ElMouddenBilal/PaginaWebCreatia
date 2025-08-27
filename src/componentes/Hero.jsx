import React, { useEffect, useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  const scrollToPortfolio = () => {
    const element =
      document.getElementById("proyectos") ||
      document.getElementById("portfolio");
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    // Manejo responsivo del tamaño de ventana
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize(); // Establecer tamaño inicial
    window.addEventListener('resize', handleResize);

    // Manejo de eventos de pointer para móvil
    const el = document.getElementById("spline-wrapper");
    if (!el) return () => window.removeEventListener('resize', handleResize);
    
    const handlePointer = (e) => {
      if (window.innerWidth < 768) e.stopPropagation();
    };
    
    el.addEventListener("wheel", handlePointer, { passive: true });
    el.addEventListener("touchmove", handlePointer, { passive: true });
    
    return () => {
      window.removeEventListener('resize', handleResize);
      el.removeEventListener("wheel", handlePointer);
      el.removeEventListener("touchmove", handlePointer);
    };
  }, []);

  // Determinar si es móvil basado en el tamaño de ventana
  const isMobile = windowSize.width < 768;
  const isTablet = windowSize.width >= 768 && windowSize.width < 1024;

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center px-2 sm:px-4 md:px-6 lg:px-8 h-screen max-h-screen overflow-x-hidden"
      aria-label="Sección principal"
    >
      {/* Floating geometric shapes - Optimizadas para cada dispositivo */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-x-hidden">
        {/* Shape 1 - Ajustada para cada breakpoint */}
        <div className="absolute top-[15%] sm:top-1/4 left-[3%] sm:left-[8%] md:left-[12%] lg:left-[15%] xl:left-[18%] 
                        w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 
                        h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 
                        bg-gradient-to-r from-indigo-500/8 to-purple-500/8 
                        rounded-full blur-xl motion-safe:animate-pulse" />
        
        {/* Shape 2 */}
        <div className="absolute bottom-[15%] sm:top:[75%] md:top-[78%] right-[3%] sm:right-[8%] md:right-[12%] lg:right-[16%] 
                        w-12 sm:w-14 md:w-16 lg:w-20 xl:w-24 
                        h-12 sm:h-14 md:h-16 lg:h-20 xl:h-24 
                        bg-gradient-to-r from-cyan-500/8 to-indigo-500/8 
                        rounded-full blur-xl motion-safe:animate-pulse motion-safe:delay-1000" />
        
        {/* Shape 3 */}
        <div className="absolute top-[45%] sm:top-1/2 right:[15%] sm:right-[18%] md:right-[22%] lg:right-[25%] 
                        w-10 sm:w-12 md:w-14 lg:w-16 xl:w-18 
                        h-10 sm:h-12 md:h-14 lg:h-16 xl:h-18 
                        bg-gradient-to-r from-purple-500/8 to-pink-500/8 
                        rounded-full blur-xl motion-safe:animate-pulse motion-safe:delay-2000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-12">
          
          {/* Content Section - Optimizada para todos los dispositivos */}
          <div className="order-1 lg:order-1 text-center lg:text-left space-y-4 sm:space-y-6 md:space-y-8 relative z-10">
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 
                              rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-indigo-500/30 
                              mx-auto lg:mx-0 text-xs sm:text-sm">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-300" aria-hidden="true" />
                <span className="font-medium text-indigo-200">
                  Desarrollo Web Profesional
                </span>
              </div>

              {/* Título principal - Mejorado para responsividad */}
              <h1 className="font-bold leading-[1.2] sm:leading-tight pb-2 sm:pb-0">
                {/* Tamaños responsivos más precisos */}
                <div className="text-[1.75rem] xs:text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.25rem] xl:text-[3.75rem]">
                  <span className="bg-gradient-to-r from-white via-indigo-200 to-white bg-clip-text text-transparent block">
                    Transformamos tus
                  </span>
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent block">
                    Ideas en Realidad
                  </span>
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-white bg-clip-text text-transparent block pb-1">
                    Digital 
                  </span>
                </div>
              </h1>

              {/* Descripción - Mejor espaciado responsivo */}
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed 
                           max-w-none sm:max-w-lg lg:max-w-xl mx-auto lg:mx-0 
                           px-1 sm:px-0">
                Creamos páginas web y landing pages excepcionales que impulsan tu
                negocio al siguiente nivel. Diseño moderno, tecnología avanzada y
                resultados garantizados.
              </p>
            </div>

            {/* CTA Button - Mejorado para móviles */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-2 sm:px-0">
              <button
                onClick={scrollToPortfolio}
                className="group bg-gradient-to-r from-indigo-500 to-purple-600 text-white 
                          px-5 sm:px-7 md:px-8 py-2.5 sm:py-3.5 md:py-4 
                          rounded-xl hover:from-indigo-600 hover:to-purple-700 
                          transition-all duration-300 font-semibold 
                          shadow-lg hover:shadow-xl transform hover:scale-105 
                          flex items-center justify-center gap-2 
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40
                          text-sm sm:text-base w-full sm:w-auto"
                aria-label="Ver nuestro trabajo"
              >
                <span>Ver Nuestro Trabajo</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>

          {/* 3D Spline Section - Completamente optimizada */}
          <div className="order-2 lg:order-2 relative mt-4 sm:mt-6 lg:mt-0">
            <div
              id="spline-wrapper"
              className={`
                relative w-full overflow-hidden
                {isMobile 
                  ? 'h-[12rem] xs:h-[14rem] pointer-events-none' 
                  : isTablet 
                    ? 'h-[18rem] sm:h-[22rem] md:h-[26rem] pointer-events-auto' 
                    : 'h-[32rem] lg:h-[36rem] xl:h-[40rem] 2xl:h-[44rem] pointer-events-auto'
                }
                ${!isMobile && !isTablet 
                  ? 'md:absolute md:top-1/2 md:-translate-y-1/2 md:right-[-200px] lg:right-[-280px] xl:right-[-340px] 2xl:right-[-400px] md:w-[min(900px,90vw)] lg:w-[min(1000px,85vw)] xl:w-[min(1100px,80vw)]' 
                  : ''
                }
                z-[60] rounded-xl
              `}
              style={{ 
                contain: "layout paint", 
                isolation: "isolate",
                // Evitar scroll en móvil
                ...(isMobile && { touchAction: 'none' })
              }}
              aria-label="Animación 3D decorativa"
              role="img"
            >
              {/* Loading skeleton sólo en tablet/desktop */}
              {!isMobile && !splineLoaded && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-white/0 
                                border border-white/10 backdrop-blur-sm animate-pulse flex items-center justify-center">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-indigo-500/30 border-t-indigo-500 
                                  rounded-full animate-spin"></div>
                </div>
              )}

              {/* Spline solo en tablet/desktop */}
              {!isMobile && (
                <div className={`w-full h-full transition-opacity duration-500 ${splineLoaded ? 'opacity-100' : 'opacity-0'}`}>
                  <Spline
                    scene="https://prod.spline.design/6dwg4PHIjvDraY6G/scene.splinecode"
                    onLoad={() => setSplineLoaded(true)}
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block'
                    }}
                  />
                </div>
              )}

              {/* En móvil no mostramos nada */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
