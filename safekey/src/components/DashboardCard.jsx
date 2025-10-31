import { useState } from "react"
import { FaEdit, FaStar, FaEllipsisH } from "react-icons/fa"

// Función para generar el ícono con la letra inicial
const generarIcono = (nombre) => {
  if (!nombre || nombre.trim() === "") {
    return (
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold bg-gray-500">
        ?
      </div>
    );
  }

  const letraInicial = nombre.charAt(0).toUpperCase();
  const colores = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
    'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
    'bg-orange-500', 'bg-cyan-500', 'bg-lime-500', 'bg-amber-500'
  ];
  
  const indiceColor = letraInicial.charCodeAt(0) % colores.length;
  
  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${colores[indiceColor]}`}>
      {letraInicial}
    </div>
  );
};

export default function DashboardCard({ title, value, subtitle, onClick, temaOscuro = false, variant = "metric" }) {
  const [selected, setSelected] = useState(false)

  const handleClick = () => {
    if (variant === "list") {
      setSelected(!selected)
    }
    if (onClick) onClick()
  }

  // VARIANTE PARA MÉTRICAS (Home) - Fondo negro, sin ícono
  if (variant === "metric") {
    return (
      <div
        onClick={handleClick}
        className={`
          rounded-lg p-6 cursor-pointer transition-all duration-300 
          hover:scale-105 hover:shadow-2xl
          flex flex-col items-center justify-center text-center
          bg-black text-white min-h-[140px] w-full
        `}
      >
        {/* Título completo sin logo */}
        <h3 className="text-lg font-semibold mb-3">
          {title}
        </h3>
        
        {/* Valor */}
        <div className="text-3xl font-bold">
          {value}
        </div>
        
        {/* Indicador de clic */}
        <div className="mt-2 text-sm text-gray-400">
          Click para ver →
        </div>
      </div>
    )
  }

  // VARIANTE PARA LISTA (Contraseñas) - Con ícono y botones
  return (
    <div
      onClick={handleClick}
      className={`flex items-center justify-between rounded-lg p-4 shadow cursor-pointer transition-all ${
        temaOscuro 
          ? 'bg-gray-800 text-white hover:bg-gray-700' 
          : 'bg-white text-gray-900 hover:bg-gray-50'
      } ${
        selected ? "ring-2 ring-yellow-500" : "hover:ring-2 hover:ring-yellow-400"
      }`}
    >
      {/* Logo y texto */}
      <div className="flex items-center space-x-4">
        {generarIcono(title)}
        <div>
          <div className="text-lg font-semibold">{title}</div>
          <div className={`text-sm ${temaOscuro ? 'text-gray-300' : 'text-gray-600'}`}>
            {value}
          </div>
          {subtitle && (
            <div className={`text-xs ${temaOscuro ? 'text-gray-400' : 'text-gray-500'}`}>
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {/* Botones de acción */}
      {selected && (
        <div className="flex items-center space-x-3">
          <button 
            className={`p-2 rounded hover:bg-opacity-20 hover:bg-blue-500 ${
              temaOscuro ? 'bg-gray-700 text-blue-400' : 'bg-gray-200 text-blue-500'
            }`}
          >
            <FaEdit />
          </button>
          <button 
            className={`p-2 rounded hover:bg-opacity-20 hover:bg-yellow-500 ${
              temaOscuro ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-yellow-500'
            }`}
          >
            <FaStar />
          </button>
          <button 
            className={`p-2 rounded hover:bg-opacity-20 hover:bg-gray-500 ${
              temaOscuro ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-600'
            }`}
          >
            <FaEllipsisH />
          </button>
        </div>
      )}
    </div>
  )
}