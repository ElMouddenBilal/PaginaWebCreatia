// src/componentes/Contacto.jsx
import React from "react";
import { Mail, MessageSquare, ArrowRight } from "lucide-react";

const Contacto = () => {
  const handleEmailClick = () => {
    // sin espacios al final del email
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=creatia_info@creatia.website",
      "_blank"
    );
  };

  return (
    <section
      id="contacto"
      // Fondo transparente para heredar el radial de App
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 rounded-full px-4 py-2 border border-cyan-400/20 mb-5">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">Contacto</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
              ¿Listo para tu
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              próximo proyecto?
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            Transformemos tus ideas en una experiencia digital excepcional. 
            Escríbenos y comencemos a crear algo extraordinario juntos.
          </p>
        </div>

        {/* Card de contacto */}
        <div className="max-w-4xl mx-auto relative group">
          {/* Glow suave detrás (mantiene estética, sin cambiar el fondo global) */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-purple-500/10 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition duration-700" />

          <div className="relative bg-gradient-to-br from-gray-800/40 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-12 border border-white/10 group-hover:border-cyan-400/30 shadow-2xl transition-all duration-500">
            <div className="relative z-10 text-center">
              {/* Icono principal */}
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-2xl mb-8 shadow-xl transform group-hover:scale-110 transition duration-500">
                <Mail className="w-10 h-10 text-white" />
              </div>

              {/* Título */}
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 transition-all duration-500 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-indigo-400 group-hover:bg-clip-text">
                Hablemos de tu Proyecto
              </h3>

              <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                Tienes una idea increíble, nosotros tenemos la experiencia para hacerla realidad. 
                Escríbenos y descubre cómo podemos darle vida a tu visión digital.
              </p>

              {/* Email visible */}
              <div className="inline-flex items-center gap-3 bg-black/40 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/10 group-hover:border-cyan-400/40 transition duration-300 mx-auto mb-6">
                <Mail className="w-6 h-6 text-cyan-400" />
                <span className="text-xl font-semibold text-white">
                  creatia_info@creatia.website
                </span>
              </div>

              {/* Botón CTA centrado debajo */}
              <div className="flex justify-center">
                <button
                  onClick={handleEmailClick}
                  className="group/btn inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white px-10 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:from-cyan-600 hover:to-indigo-600 transition-all duration-500 hover:shadow-cyan-500/30 transform hover:scale-105"
                >
                  <span>Enviar Email</span>
                  <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>

              {/* Subtítulo */}
              <p className="text-slate-400 mt-6 text-sm">
                ✨ Respuesta garantizada en menos de 24 horas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
