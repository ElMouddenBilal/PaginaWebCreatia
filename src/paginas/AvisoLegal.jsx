import React from "react";

const AvisoLegal = () => {
  return (
    <main
      id="aviso-legal"
      className="pt-44 sm:pt-56 md:pt-64 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 scroll-mt-56"
    >
      <div className="max-w-3xl mx-auto text-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Aviso Legal</h1>
        <p className="text-sm text-gray-400 mb-8">Última actualización: 26 de agosto de 2025</p>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">1. Titular del sitio web</h2>
          <p>
            En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la
            Información y de Comercio Electrónico (LSSI-CE), se informa que el titular de este sitio web es:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Nombre comercial:</strong> Creatia</li>
            <li><strong>Titular:</strong> Bilal El Muezzin</li>
            {/* NIF/CIF: omitido a petición del cliente */}
            <li><strong>Domicilio:</strong> BARCELONA, ESPAÑA</li>
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:creatia_info@creatia.website"
                className="text-indigo-300 hover:text-indigo-200"
              >
                creatia_info@creatia.website
              </a>
            </li>
            {/* Teléfono (opcional): omitido a petición del cliente */}
          </ul>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">2. Objeto</h2>
          <p>
            Este sitio web tiene por objeto presentar servicios de desarrollo web, diseño y creación de
            landing pages. La información mostrada es de carácter general y orientativo.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">3. Condiciones de uso</h2>
          <p>
            El acceso y uso del sitio atribuye la condición de usuario e implica la aceptación de estas
            condiciones. El usuario se compromete a hacer un uso adecuado del contenido y a no realizar
            actividades ilícitas o contrarias a la buena fe y al orden público.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">4. Propiedad intelectual e industrial</h2>
          <p>
            Todos los contenidos de este sitio (textos, imágenes, logotipos, diseño, código) son titularidad
            del propietario o de terceros que han autorizado su uso y están protegidos por la normativa de
            propiedad intelectual e industrial. Queda prohibida la reproducción, distribución o transformación
            no autorizada.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">5. Enlaces</h2>
          <p>
            Este sitio puede contener enlaces a páginas de terceros. El titular no se responsabiliza de los
            contenidos, políticas o prácticas de estos sitios enlazados.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">6. Limitación de responsabilidad</h2>
          <p>
            El titular no garantiza la disponibilidad continua del sitio ni la inexistencia de errores
            técnicos y no será responsable de los daños y perjuicios derivados de interferencias,
            interrupciones, virus informáticos u otros elementos ajenos.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">7. Protección de datos</h2>
          <p>
            El tratamiento de los datos personales se regula en nuestra{" "}
            <a href="/politica-de-privacidad" className="text-indigo-300 hover:text-indigo-200 underline">
              Política de Privacidad
            </a>.
          </p>
        </section>

        <section className="space-y-4 mb-8">
          <h2 className="text-xl font-semibold text-white">8. Cookies</h2>
          <p>
            Este sitio no utiliza cookies no técnicas ni de terceros que requieran consentimiento.
            Para más información, consulte la{" "}
            <a href="/politica-de-cookies" className="text-indigo-300 hover:text-indigo-200 underline">
              Política de Cookies
            </a>.
          </p>
        </section>

        <section className="space-y-4 mb-10">
          <h2 className="text-xl font-semibold text-white">9. Legislación aplicable</h2>
          <p>
            Estas condiciones se rigen por la legislación española. Para cualquier controversia se
            someterán a los juzgados y tribunales de Barcelona, salvo que la normativa aplicable
            disponga otra cosa.
          </p>
        </section>

        <div className="text-sm text-gray-400">
          Si necesitas contactar con nosotros respecto a este Aviso Legal, escribe a{" "}
          <a
            href="mailto:creatia_info@creatia.website"
            className="text-indigo-300 hover:text-indigo-200"
          >
            creatia_info@creatia.website
          </a>.
        </div>
      </div>
    </main>
  );
};

export default AvisoLegal;
