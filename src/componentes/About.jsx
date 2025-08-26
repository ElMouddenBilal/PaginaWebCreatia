import React from "react";
import {
  Users,
  Award,
  Target,
  Zap,
  Code,
  Palette,
  Smartphone,
  Search,
} from "lucide-react";

const About = () => {
  const services = [
    {
      icon: Code,
      title: "Desarrollo Web",
      description:
        "Sitios rápidos, seguros y adaptados a móvil con tecnologías actuales.",
    },
    {
      icon: Palette,
      title: "Diseño UI/UX",
      description:
        "Interfaces limpias y centradas en claridad, usabilidad y conversión.",
    },
    {
      icon: Smartphone,
      title: "Landing Pages",
      description: "Landings enfocadas en objetivos: leads, reservas o ventas.",
    },
    {
      icon: Search,
      title: "SEO Optimización",
      description:
        "SEO técnico esencial, rendimiento y buenas prácticas para buscadores.",
    },
  ];

  const process = [
    { step: "01", title: "Descubrimiento", description: "Contexto del negocio, público y objetivos." },
    { step: "02", title: "Estrategia", description: "Mapa del sitio, copy base y propuesta de valor." },
    { step: "03", title: "Diseño", description: "Wireframes y diseño visual antes de programar." },
    { step: "04", title: "Desarrollo", description: "Implementación cuidada y feedback en cada sprint." },
    { step: "05", title: "Lanzamiento", description: "Dominio, hosting y analítica básica configurada." },
    { step: "06", title: "Soporte", description: "Mejoras continuas y pequeños ajustes posteriores." },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6 lg:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-indigo-500/30 mb-3 sm:mb-4">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-400" />
            <span className="text-xs sm:text-sm font-medium text-indigo-300">
              Sobre Creatia
            </span>
          </div>
          
          <h2 className="font-bold mb-4 sm:mb-6 px-1 break-words">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-white bg-clip-text text-transparent block text-[1.8rem] xs:text-[2rem] sm:text-[2.5rem] md:text-4xl lg:text-5xl leading-tight">
              Desarrollo Web & Landings que Funcionan
            </span>
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 md:px-0">
            Diseñamos y construimos experiencias digitales claras, rápidas y enfocadas en resultados.
            Proceso cuidado, comunicación directa y enfoque práctico para aportar valor real a tu proyecto.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16 md:mb-20 px-1 sm:px-0">
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-600/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-indigo-400/20 backdrop-blur-sm hover:border-indigo-400/40 transition-all duration-300 group">
            <Award className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-indigo-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">Calidad Cuidada</h3>
            <p className="text-sm sm:text-base text-gray-300">
              Código limpio, accesibilidad, rendimiento y buenas prácticas desde el inicio.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500/10 to-cyan-600/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-purple-400/20 backdrop-blur-sm hover:border-purple-400/40 transition-all duration-300 group">
            <Target className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-purple-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">
              Enfoque en Resultados
            </h3>
            <p className="text-sm sm:text-base text-gray-300">
              Diseño y contenido orientados a objetivos de negocio medibles.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-cyan-500/10 to-indigo-600/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-cyan-400/20 backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300 group">
            <Zap className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-cyan-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">Entrega Ágil</h3>
            <p className="text-sm sm:text-base text-gray-300">
              Sprints cortos, avances visibles y plazos claros para lanzar sin fricción.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-2 break-words">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Nuestros Servicios
            </span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 px-1 sm:px-0">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 border border-gray-700/50 hover:border-indigo-500/50 transition-all duration-300 group hover:transform hover:scale-105"
              >
                <service.icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-indigo-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-2 sm:mb-3">
                  {service.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Timeline */}
        <div className="px-1 sm:px-0">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-2 break-words">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Nuestro Proceso
            </span>
          </h3>
          
          <div className="relative">
            {/* Process Flow Line - Solo visible en lg+ */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-indigo-500 transform -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative">
              {process.map((item, index) => (
                <div
                  key={index}
                  className="relative bg-gradient-to-br from-gray-800/30 to-gray-900/50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-gray-700/30 hover:border-purple-500/50 transition-all duration-500 group hover:transform hover:scale-105 backdrop-blur-sm"
                >
                  {/* Floating number badge */}
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg group-hover:shadow-xl transition-all duration-300 border-2 sm:border-4 border-black text-sm sm:text-base">
                      {item.step}
                    </div>
                  </div>
                  
                  {/* Glowing effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 pt-4 sm:pt-6">
                    <h4 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 text-center group-hover:text-purple-300 transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-sm sm:text-base text-gray-300 text-center leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10 blur-xl"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 