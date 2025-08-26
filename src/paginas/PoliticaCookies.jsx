import React from "react";

const PoliticaCookies = () => {
  return (
    <main
      id="cookies"
      className="pt-44 sm:pt-56 md:pt-64 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 scroll-mt-56"
    >
      <div className="max-w-3xl mx-auto text-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Política de Cookies</h1>
        <p className="text-sm text-gray-400 mb-8">Última actualización: 26 de agosto de 2025</p>

        <section className="space-y-4 mb-8">
          <p>
            Este sitio web no utiliza cookies no técnicas ni de terceros con fines analíticos o publicitarios.
            Solo se emplean, en su caso, cookies técnicas necesarias para el correcto funcionamiento del sitio.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="text-xl font-semibold text-white">Cómo gestionar cookies</h2>
          <p>
            Puedes bloquear o eliminar cookies desde la configuración de tu navegador. Consulta la ayuda de tu
            navegador para más información.
          </p>
        </section>
      </div>
    </main>
  );
};

export default PoliticaCookies;
