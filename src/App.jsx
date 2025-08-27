import "./App.css";
import About from "./componentes/About.jsx";
import Contacto from "./componentes/Contacto.jsx";
import Hero from "./componentes/Hero.jsx";
import Navbar from "./componentes/Navbar.jsx";
import Proyectos from "./componentes/Proyectos.jsx";
import Footer from "./componentes/Footer.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

// ✅ Importa los componentes React (no archivos HTML)
import AvisoLegal from "./paginas/AvisoLegal.jsx";
import PoliticaPrivacidad from "./paginas/PoliticaPrivacidad.jsx";
import PoliticaCookies from "./paginas/PoliticaCookies.jsx";

function App() {
  return (
    <div className="min-h-screen w-full relative bg-black">
      {/* Fondo con degradado radial */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99, 102, 241, 0.25), transparent 70%), #000000",
        }}
      />

      {/* Contenido */}
      <BrowserRouter>
        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Proyectos />
                  <Contacto />
                </>
              }
            />
            <Route path="/aviso-legal" element={<AvisoLegal />} />
            <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
            <Route path="/politica-de-cookies" element={<PoliticaCookies />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
