import { useEffect } from "react";

export default function PoliticaCookies() {
  useEffect(() => {
    window.location.replace("/politica-de-cookies.html");
  }, []);

  return (
    <main className="pt-44 sm:pt-56 md:pt-64 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-gray-200">
        <h1 className="text-2xl font-bold mb-3">Redirigiendo a Política de Cookies…</h1>
        <p className="text-gray-400">
          Si no se te redirige, haz clic{" "}
          <a href="/politica-de-cookies.html" className="underline text-indigo-300">
            aquí
          </a>.
        </p>
      </div>
    </main>
  );
}
