import { useState } from "react"

export default function AlertsList({ isDetailed = false, onShowAll, temaOscuro = false }) {
  const [selected, setSelected] = useState(null)

  const alerts = [
    { title: "Inicio de sesión sospechoso", time: "Hace 1 hora", logo: "/logos/alert.png" },
    { title: "Contraseña débil detectada", time: "Hace 2 días", logo: "/logos/alert.png" },
    { title: "Actualización requerida", time: "Hace 1 semana", logo: "/logos/alert.png" },
  ]

  const containerBg = temaOscuro ? 'bg-gray-700' : 'bg-gray-200'
  const itemBg = temaOscuro ? 'bg-gray-600' : 'bg-white'
  const textColor = temaOscuro ? 'text-white' : 'text-gray-900'
  const textMuted = temaOscuro ? 'text-gray-300' : 'text-gray-500'

  return (
    <div className={`rounded-lg p-6 ${containerBg}`}>
      <h2 className={`text-lg font-semibold mb-4 ${textColor}`}>
        {isDetailed ? "Centro de Alertas" : "Alertas Recientes"}
      </h2>

      <ul className="space-y-2">
        {alerts.map((a) => (
          <li
            key={a.title}
            onClick={() => setSelected(a.title)}
            className={`flex items-center justify-between rounded-lg p-3 shadow cursor-pointer transition-all ${
              itemBg
            } ${
              selected === a.title ? "ring-2 ring-yellow-500" : ""
            }`}
          >
            <div className="flex items-center space-x-3">
              <img src={a.logo} alt="Alerta" className="w-10 h-10 rounded" />
              <div>
                <div className={`font-medium ${textColor}`}>{a.title}</div>
                <div className={`text-sm ${textMuted}`}>{a.time}</div>
              </div>
            </div>

            {selected === a.title && (
              <div className="flex space-x-3">
                <button className="text-blue-500 hover:text-blue-700">✏️</button>
                <button className="text-yellow-500 hover:text-yellow-700">⭐</button>
                <button className="text-gray-500 hover:text-gray-700">⋯</button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div
        className="text-right mt-3 text-sm text-yellow-600 cursor-pointer hover:underline"
        onClick={onShowAll}
      >
        {isDetailed ? "Volver a Home" : "Todas las Alertas →"}
      </div>
    </div>
  )
}