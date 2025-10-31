import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AlertsList from "../components/AlertsList";
import DashboardCard from "../components/DashboardCard";
import PasswordList from "../components/PasswordList";
import Sidebar from "../components/Sidebar";

export default function Home() {
  const [view, setView] = useState("home");
  const [usuario, setUsuario] = useState(null);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [menuAjustesAbierto, setMenuAjustesAbierto] = useState(false);
  const [temaOscuro, setTemaOscuro] = useState(false);
  const [tamanoLetra, setTamanoLetra] = useState("normal");
  const [notificaciones, setNotificaciones] = useState(true);
  const [idioma, setIdioma] = useState("es");
  const navigate = useNavigate();

  // Textos según idioma
  const textos = {
    es: {
      ajustes: "Ajustes de la App",
      temaOscuro: "Tema Oscuro",
      tamanoLetra: "Tamaño de Letra",
      pequeno: "Pequeño",
      normal: "Normal",
      grande: "Grande",
      notificaciones: "Notificaciones",
      idioma: "Idioma",
      contraseñas: "Contraseñas",
      alertas: "Alertas",
      fortaleza: "Fortaleza",
      contraseñasRecientes: "Contraseñas Recientes",
      alertasRecientes: "Alertas Recientes",
      noContraseñas: "Aún no hay contraseñas",
      noAlertas: "Aún no hay alertas",
      todasContraseñas: "Todas las Contraseñas",
      todasAlertas: "Todas las Alertas",
      gestorContraseñas: "Gestor de Contraseñas",
      centroAlertas: "Centro de Alertas",
      buscarContraseñas: "Buscar Contraseñas",
      buscarAlertas: "Buscar Alertas",
      ordenarPor: "Ordenar Por",
      regresar: "Regresar",
      miPerfil: "Mi Perfil",
      cerrarSesion: "Cerrar sesión",
      configProximas: "Sección de fortaleza aún no implementada 💪"
    },
    en: {
      ajustes: "App Settings",
      temaOscuro: "Dark Theme",
      tamanoLetra: "Font Size",
      pequeno: "Small",
      normal: "Normal",
      grande: "Large",
      notificaciones: "Notifications",
      idioma: "Language",
      contraseñas: "Passwords",
      alertas: "Alerts",
      fortaleza: "Strength",
      contraseñasRecientes: "Recent Passwords",
      alertasRecientes: "Recent Alerts",
      noContraseñas: "No passwords yet",
      noAlertas: "No alerts yet",
      todasContraseñas: "All Passwords",
      todasAlertas: "All Alerts",
      gestorContraseñas: "Password Manager",
      centroAlertas: "Alerts Center",
      buscarContraseñas: "Search Passwords",
      buscarAlertas: "Search Alerts",
      ordenarPor: "Sort By",
      regresar: "Back",
      miPerfil: "My Profile",
      cerrarSesion: "Logout",
      configProximas: "Strength section not implemented yet 💪"
    }
  };

  const t = textos[idioma];

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (!userData) {
      navigate("/");
    } else {
      setUsuario(userData);
    }

    // Cargar preferencias guardadas
    const temaGuardado = localStorage.getItem("temaOscuro");
    const tamanoGuardado = localStorage.getItem("tamanoLetra");
    const notificacionesGuardadas = localStorage.getItem("notificaciones");
    const idiomaGuardado = localStorage.getItem("idioma");

    if (temaGuardado) setTemaOscuro(JSON.parse(temaGuardado));
    if (tamanoGuardado) setTamanoLetra(tamanoGuardado);
    if (notificacionesGuardadas) setNotificaciones(JSON.parse(notificacionesGuardadas));
    if (idiomaGuardado) setIdioma(idiomaGuardado);
  }, [navigate]);

  useEffect(() => {
    // Aplicar tema oscuro/claro
    if (temaOscuro) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("bg-gray-900", "text-white");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("bg-gray-900", "text-white");
    }
    localStorage.setItem("temaOscuro", JSON.stringify(temaOscuro));
  }, [temaOscuro]);

  useEffect(() => {
    // Aplicar tamaño de letra
    const sizes = {
      pequeno: "14px",
      normal: "16px", 
      grande: "18px"
    };
    document.documentElement.style.fontSize = sizes[tamanoLetra];
    localStorage.setItem("tamanoLetra", tamanoLetra);
  }, [tamanoLetra]);

  useEffect(() => {
    // Guardar preferencia de notificaciones
    localStorage.setItem("notificaciones", JSON.stringify(notificaciones));
  }, [notificaciones]);

  useEffect(() => {
    // Guardar preferencia de idioma
    localStorage.setItem("idioma", idioma);
  }, [idioma]);

  const handleLogout = () => {
    localStorage.removeItem("usuarioActivo");
    navigate("/");
  };

  const toggleTema = () => {
    setTemaOscuro(!temaOscuro);
  };

  const toggleNotificaciones = () => {
    setNotificaciones(!notificaciones);
  };

  const cambiarTamanoLetra = (tamano) => {
    setTamanoLetra(tamano);
  };

  const cambiarIdioma = (nuevoIdioma) => {
    setIdioma(nuevoIdioma);
  };

  const renderContent = () => {
    const bgClass = temaOscuro ? "bg-gray-800 text-white" : "bg-white text-gray-900";
    const cardBgClass = temaOscuro ? "bg-gray-700" : "bg-gray-200";
    const inputBgClass = temaOscuro ? "bg-gray-600 text-white border-gray-500" : "bg-white border-gray-300";

    switch (view) {
      case "passwords":
        return (
          <div className={`p-4 sm:p-6 md:p-8 ${bgClass}`}>
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setView("home")}
                className={`px-4 py-2 rounded-full transition ${
                  temaOscuro ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                ← {t.regresar}
              </button>
              <h2 className="text-xl md:text-2xl font-semibold">
                {t.gestorContraseñas}
              </h2>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
              <input
                className={`flex-1 border rounded-md px-4 py-2 w-full ${inputBgClass}`}
                placeholder={t.buscarContraseñas}
              />
              <select className={`border rounded-md px-3 py-2 w-full md:w-auto ${inputBgClass}`}>
                <option>{t.ordenarPor}</option>
                <option>Semana</option>
                <option>Mes</option>
                <option>Año</option>
              </select>
            </div>
            {/* Mostrar mensaje de "no hay contraseñas" en lugar de la lista */}
            <div className={`rounded-lg p-8 text-center ${temaOscuro ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className={`${temaOscuro ? 'text-gray-300' : 'text-gray-500'} text-lg`}>
                {t.noContraseñas}
              </p>
            </div>
          </div>
        );

      case "alerts":
        return (
          <div className={`p-4 sm:p-6 md:p-8 ${bgClass}`}>
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setView("home")}
                className={`px-4 py-2 rounded-full transition ${
                  temaOscuro ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                ← {t.regresar}
              </button>
              <h2 className="text-xl md:text-2xl font-semibold">
                {t.centroAlertas}
              </h2>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
              <input
                className={`flex-1 border rounded-md px-4 py-2 w-full ${inputBgClass}`}
                placeholder={t.buscarAlertas}
              />
              <select className={`border rounded-md px-3 py-2 w-full md:w-auto ${inputBgClass}`}>
                <option>{t.ordenarPor}</option>
                <option>Semana</option>
                <option>Mes</option>
                <option>Año</option>
              </select>
            </div>
            {/* Mostrar mensaje de "no hay alertas" en lugar de la lista */}
            <div className={`rounded-lg p-8 text-center ${temaOscuro ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <p className={`${temaOscuro ? 'text-gray-300' : 'text-gray-500'} text-lg`}>
                {t.noAlertas}
              </p>
            </div>
          </div>
        );

      default:
        return (
          <>
            {/* Tarjetas superiores - Solo nombre sin números */}
            <div className={`p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ${bgClass}`}>
              <div
                onClick={() => setView("passwords")}
                className={`rounded-lg p-8 cursor-pointer transition-all hover:scale-105 shadow-md flex items-center justify-center ${
                  temaOscuro ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-black text-white hover:bg-gray-900'
                }`}
              >
                <div className="text-xl font-semibold text-center">
                  {t.contraseñas}
                </div>
              </div>

              <div
                onClick={() => setView("alerts")}
                className={`rounded-lg p-8 cursor-pointer transition-all hover:scale-105 shadow-md flex items-center justify-center ${
                  temaOscuro ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-black text-white hover:bg-gray-900'
                }`}
              >
                <div className="text-xl font-semibold text-center">
                  {t.alertas}
                </div>
              </div>

              <div
                onClick={() => alert(t.configProximas)}
                className={`rounded-lg p-8 cursor-pointer transition-all hover:scale-105 shadow-md flex items-center justify-center ${
                  temaOscuro ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-black text-white hover:bg-gray-900'
                }`}
              >
                <div className="text-xl font-semibold text-center">
                  {t.fortaleza}
                </div>
              </div>
            </div>

            {/* Secciones inferiores - Ambas iguales */}
            <div className={`p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 ${bgClass}`}>
              {/* Sección de Contraseñas Recientes */}
              <div className={`rounded-lg p-6 ${cardBgClass}`}>
                <h2 className="text-lg font-semibold mb-4">{t.contraseñasRecientes}</h2>
                <div className={`rounded-lg p-8 text-center ${temaOscuro ? 'bg-gray-600' : 'bg-gray-100'}`}>
                  <p className={`${temaOscuro ? 'text-gray-300' : 'text-gray-500'} text-lg`}>
                    {t.noContraseñas}
                  </p>
                </div>
                <div
                  onClick={() => setView("passwords")}
                  className="text-right mt-3 text-sm text-yellow-600 cursor-pointer hover:underline"
                >
                  {t.todasContraseñas} →
                </div>
              </div>

              {/* Sección de Alertas Recientes - Igual que Contraseñas */}
              <div className={`rounded-lg p-6 ${cardBgClass}`}>
                <h2 className="text-lg font-semibold mb-4">{t.alertasRecientes}</h2>
                <div className={`rounded-lg p-8 text-center ${temaOscuro ? 'bg-gray-600' : 'bg-gray-100'}`}>
                  <p className={`${temaOscuro ? 'text-gray-300' : 'text-gray-500'} text-lg`}>
                    {t.noAlertas}
                  </p>
                </div>
                <div
                  onClick={() => setView("alerts")}
                  className="text-right mt-3 text-sm text-yellow-600 cursor-pointer hover:underline"
                >
                  {t.todasAlertas} →
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  if (!usuario) return null;

  const headerBgClass = temaOscuro ? 'bg-gray-800 text-white' : 'bg-black text-white';
  const menuBgClass = temaOscuro ? 'bg-gray-700 text-white' : 'bg-white text-black';

  return (
    <div className={`flex flex-col md:flex-row h-screen overflow-hidden ${temaOscuro ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className="hidden md:block">
        <Sidebar onSelect={setView} temaOscuro={temaOscuro} />
      </div>

      <header className={`flex justify-between items-center px-4 py-3 md:hidden ${headerBgClass}`}>
        <button onClick={() => setMenuAbierto(!menuAbierto)} className="text-2xl focus:outline-none">
          ☰
        </button>
        <h1 className="text-lg font-semibold">SafeKey</h1>
        <div
          className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          👤
        </div>
      </header>

      <main className={`flex-1 overflow-y-auto ${temaOscuro ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        <header className={`hidden md:flex justify-between items-center px-6 py-4 ${headerBgClass}`}>
          <div className="flex items-center gap-3">
            {/* Logo original con candado */}
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
              🔒
            </div>
            <h1 className="text-lg font-semibold">SafeKey</h1>
          </div>
          <div className="flex items-center space-x-4 relative">
            {/* Menú de Ajustes */}
            <div className="relative">
              <button
                className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition"
                onClick={() => setMenuAjustesAbierto(!menuAjustesAbierto)}
              >
                ⚙️
              </button>
              {menuAjustesAbierto && (
                <div className={`absolute right-0 mt-2 rounded-lg shadow-lg py-3 w-64 z-20 ${menuBgClass}`}>
                  <div className="px-4 py-2 border-b border-gray-600">
                    <h3 className="font-semibold">{t.ajustes}</h3>
                  </div>
                  
                  {/* Tema Oscuro/Claro */}
                  <div className="px-4 py-2 border-b border-gray-600">
                    <div className="flex justify-between items-center">
                      <span>{t.temaOscuro}</span>
                      <button
                        onClick={toggleTema}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          temaOscuro ? 'bg-yellow-500' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full transition-transform ${
                            temaOscuro ? 'transform translate-x-7' : 'transform translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Tamaño de Letra */}
                  <div className="px-4 py-2 border-b border-gray-600">
                    <span className="block mb-2">{t.tamanoLetra}</span>
                    <div className="flex gap-2">
                      {["pequeno", "normal", "grande"].map((tamano) => (
                        <button
                          key={tamano}
                          onClick={() => cambiarTamanoLetra(tamano)}
                          className={`flex-1 py-1 rounded text-sm ${
                            tamanoLetra === tamano
                              ? "bg-yellow-500 text-white"
                              : temaOscuro ? "bg-gray-600 hover:bg-gray-500" : "bg-gray-200 hover:bg-gray-300"
                          }`}
                        >
                          {tamano === "pequeno" && "A"}
                          {tamano === "normal" && "A"}
                          {tamano === "grande" && "A"}
                        </button>
                      ))}
                    </div>
                    <div className={`flex justify-between text-xs mt-1 ${temaOscuro ? 'text-gray-400' : 'text-gray-500'}`}>
                      <span>{t.pequeno}</span>
                      <span>{t.normal}</span>
                      <span>{t.grande}</span>
                    </div>
                  </div>

                  {/* Notificaciones */}
                  <div className="px-4 py-2 border-b border-gray-600">
                    <div className="flex justify-between items-center">
                      <span>{t.notificaciones}</span>
                      <button
                        onClick={toggleNotificaciones}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          notificaciones ? 'bg-yellow-500' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full transition-transform ${
                            notificaciones ? 'transform translate-x-7' : 'transform translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Idioma */}
                  <div className="px-4 py-2">
                    <span className="block mb-2">{t.idioma}</span>
                    <select 
                      value={idioma}
                      onChange={(e) => cambiarIdioma(e.target.value)}
                      className={`w-full border rounded px-2 py-1 text-sm ${temaOscuro ? 'bg-gray-600 border-gray-500 text-white' : 'bg-white border-gray-300'}`}
                    >
                      <option value="es">Español</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Notificaciones */}
            <div className="bg-gray-800 p-2 rounded-full relative cursor-pointer">
              🔔
              {notificaciones && (
                <span className="absolute top-0 right-0 bg-red-600 text-xs rounded-full px-1">
                  1
                </span>
              )}
            </div>

            {/* Perfil de Usuario */}
            <div className="relative">
              <div
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer"
                onClick={() => setMenuAbierto(!menuAbierto)}
              >
                👤
              </div>
              {menuAbierto && (
                <div className={`absolute right-0 mt-2 rounded-lg shadow-lg py-2 w-48 z-10 ${menuBgClass}`}>
                  <p className={`px-4 py-2 text-sm border-b ${temaOscuro ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-700'}`}>
                    {usuario.nombre} {usuario.apellido}
                  </p>
                  <button
                    onClick={() => {
                      setMenuAbierto(false);
                      navigate("/profile");
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:${temaOscuro ? 'bg-gray-600' : 'bg-gray-100'}`}
                  >
                    👤 {t.miPerfil}
                  </button>
                  <button
                    onClick={() => {
                      setMenuAbierto(false);
                      handleLogout();
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:${temaOscuro ? 'bg-gray-600' : 'bg-gray-100'} border-t ${temaOscuro ? 'border-gray-600' : 'border-gray-200'}`}
                  >
                    🚪 {t.cerrarSesion}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}