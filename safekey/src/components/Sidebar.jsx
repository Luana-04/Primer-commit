// src/components/Sidebar.jsx
import { useState } from "react";

// Textos del sidebar según idioma
const textosSidebar = {
  es: {
    home: "Home",
    contraseñas: "Contraseñas",
    alertas: "Alertas", 
    cerrarSesion: "Cerrar sesión",
    configuracion: "Configuración"
  },
  en: {
    home: "Home",
    contraseñas: "Passwords",
    alertas: "Alerts",
    cerrarSesion: "Logout", 
    configuracion: "Settings"
  }
}

export default function Sidebar({ onSelect, temaOscuro = false, idioma = "es" }) {
  const [open, setOpen] = useState(false);

  // Obtener textos según el idioma
  const t = textosSidebar[idioma];

  const bgClass = temaOscuro ? 'bg-gray-800' : 'bg-black';
  const hoverClass = temaOscuro ? 'hover:bg-gray-700' : 'hover:bg-gray-800';
  const borderClass = temaOscuro ? 'border-gray-700' : 'border-gray-800';

  const handleSelection = (view) => {
    onSelect(view);
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "/";
  };

  return (
    <>
      {/* Header móvil */}
      <div className={`md:hidden fixed top-0 left-0 right-0 ${bgClass} text-white flex justify-between items-center px-5 py-3 z-40`}>
        <h1 className="text-xl font-bold">SafeKey</h1>
        <button onClick={() => setOpen(!open)} className="text-2xl">
          ☰
        </button>
      </div>

      {/* Sidebar escritorio */}
      <aside className={`hidden md:flex flex-col ${bgClass} text-white w-64 min-h-screen overflow-y-auto`}>
        <div className={`text-2xl font-bold px-6 py-8 border-b ${borderClass}`}>
          SafeKey
        </div>

        <nav className="flex flex-col space-y-2 px-6 py-6 flex-1">
          <button
            onClick={() => onSelect("home")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            🏠 {t.home}
          </button>
          <button
            onClick={() => onSelect("passwords")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            🔑 {t.contraseñas}
          </button>
          <button
            onClick={() => onSelect("alerts")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            ⚠️ {t.alertas}
          </button>
        </nav>

        <div className={`border-t ${borderClass} p-6`}>
          <button
            onClick={handleLogout}
            className={`text-left py-2 px-3 w-full rounded ${hoverClass} transition text-red-400`}
          >
            🚪 {t.cerrarSesion}
          </button>
        </div>
      </aside>

      {/* Menú desplegable móvil */}
      {open && (
        <div className={`fixed top-12 left-0 right-0 ${bgClass} text-white z-30 p-4 flex flex-col space-y-3 md:hidden`}>
          <button
            onClick={() => handleSelection("home")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            🏠 {t.home}
          </button>
          <button
            onClick={() => handleSelection("passwords")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            🔑 {t.contraseñas}
          </button>
          <button
            onClick={() => handleSelection("alerts")}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition`}
          >
            ⚠️ {t.alertas}
          </button>
          <button
            onClick={handleLogout}
            className={`text-left py-2 px-3 rounded ${hoverClass} transition text-red-400`}
          >
            🚪 {t.cerrarSesion}
          </button>
        </div>
      )}
    </>
  );
}
