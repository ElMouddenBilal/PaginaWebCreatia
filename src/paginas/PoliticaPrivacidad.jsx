import React from "react";

const PoliticaPrivacidad = () => {
  return (
    <main
      id="privacidad"
      className="pt-44 sm:pt-56 md:pt-64 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 scroll-mt-56"
    >
      <div className="max-w-3xl mx-auto text-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Política de Privacidad</h1>
        <p className="text-sm text-gray-400 mb-8">Última actualización: 26 de agosto de 2025</p>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">1. Responsable</h2>
          <p>
            Responsable: <strong>Bilal El Muezzin</strong> (Creatia) — Domicilio: <strong>Barcelona, España</strong> — Email:{" "}
            <a
              href="mailto:creatia_info@creatia.website"
              className="text-indigo-300 hover:text-indigo-200 underline"
            >
              creatia_info@creatia.website
            </a>
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">2. Finalidades y base jurídica</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Atender consultas enviadas por email o formulario (base: consentimiento/interés legítimo).</li>
            <li>Gestión administrativa y comunicaciones relacionadas con los servicios (base: ejecución de contrato).</li>
          </ul>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">3. Conservación</h2>
          <p>Los datos se conservarán el tiempo necesario para atender las finalidades y plazos legales.</p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">4. Destinatarios</h2>
          <p>No se prevén cesiones de datos, salvo obligación legal o proveedores necesarios para la prestación del servicio.</p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">5. Derechos</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad en{" "}
            <a
              href="mailto:creatia_info@creatia.website"
              className="text-indigo-300 hover:text-indigo-200 underline"
            >
              creatia_info@creatia.website
            </a>
            . Si no estás conforme, puedes reclamar ante la AEPD.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="text-xl font-semibold text-white">6. Procedencia</h2>
          <p>Los datos se recaban directamente del interesado mediante correo electrónico o formularios del sitio.</p>
        </section>
      </div>
    </main>
  );
};

export default PoliticaPrivacidad;
