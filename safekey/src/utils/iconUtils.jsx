// src/utils/iconUtils.jsx
import React from "react";

// 🧩 Repositorio de imágenes para servicios populares
export const repositorioImagenes = {
  // Redes Sociales
  'facebook': 'https://cdn-icons-png.flaticon.com/512/124/124010.png',
  'instagram': 'https://cdn-icons-png.flaticon.com/512/174/174855.png',
  'twitter': 'https://cdn-icons-png.flaticon.com/512/124/124021.png',
  'linkedin': 'https://cdn-icons-png.flaticon.com/512/174/174857.png',
  'whatsapp': 'https://cdn-icons-png.flaticon.com/512/124/124034.png',
  'tiktok': 'https://cdn-icons-png.flaticon.com/512/3046/3046126.png',

  // Streaming
  'netflix': 'https://cdn-icons-png.flaticon.com/512/2504/2504929.png',
  'spotify': 'https://cdn-icons-png.flaticon.com/512/2111/2111624.png',
  'youtube': 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png',
  'disney': 'https://cdn-icons-png.flaticon.com/512/2504/2504955.png',
  'hbo': 'https://cdn-icons-png.flaticon.com/512/2504/2504956.png',
  'amazon prime': 'https://cdn-icons-png.flaticon.com/512/2504/2504954.png',

  // Correo
  'gmail': 'https://cdn-icons-png.flaticon.com/512/300/300221.png',
  'outlook': 'https://cdn-icons-png.flaticon.com/512/732/732228.png',
  'hotmail': 'https://cdn-icons-png.flaticon.com/512/732/732228.png',
  'yahoo': 'https://cdn-icons-png.flaticon.com/512/2504/2504957.png',

  // Bancos
  'galicia': 'https://cdn-icons-png.flaticon.com/512/2504/2504958.png',
  'santander': 'https://cdn-icons-png.flaticon.com/512/2504/2504959.png',
  'bbva': 'https://cdn-icons-png.flaticon.com/512/2504/2504960.png',
  'nación': 'https://cdn-icons-png.flaticon.com/512/2504/2504961.png',
  'macro': 'https://cdn-icons-png.flaticon.com/512/2504/2504976.png',

  // Tecnología
  'google': 'https://cdn-icons-png.flaticon.com/512/300/300221.png',
  'microsoft': 'https://cdn-icons-png.flaticon.com/512/2504/2504962.png',
  'apple': 'https://cdn-icons-png.flaticon.com/512/2504/2504963.png',
  'amazon': 'https://cdn-icons-png.flaticon.com/512/2504/2504964.png',
  'github': 'https://cdn-icons-png.flaticon.com/512/2111/2111612.png',

  // Juegos
  'steam': 'https://cdn-icons-png.flaticon.com/512/2504/2504965.png',
  'epic games': 'https://cdn-icons-png.flaticon.com/512/2504/2504966.png',
  'xbox': 'https://cdn-icons-png.flaticon.com/512/2504/2504967.png',
  'playstation': 'https://cdn-icons-png.flaticon.com/512/2504/2504968.png',

  // Comercio
  'mercadopago': 'https://cdn-icons-png.flaticon.com/512/2504/2504971.png',
  'mercadolibre': 'https://cdn-icons-png.flaticon.com/512/2504/2504972.png',
  'rappi': 'https://cdn-icons-png.flaticon.com/512/2504/2504973.png',
  'pedidosya': 'https://cdn-icons-png.flaticon.com/512/2504/2504974.png',
};

// 🧠 Función para buscar en el repositorio
export const obtenerImagenRepo = (nombre) => {
  if (!nombre || nombre.trim() === "") {
    return null;
  }

  const nombreLimpio = nombre.toLowerCase().trim();

  // Buscar coincidencia exacta
  if (repositorioImagenes[nombreLimpio]) {
    return repositorioImagenes[nombreLimpio];
  }

  // Buscar coincidencias parciales
  for (const [key, value] of Object.entries(repositorioImagenes)) {
    if (nombreLimpio.includes(key) || key.includes(nombreLimpio)) {
      return value;
    }
  }

  return null;
};

// 🔤 Nueva función: obtener la letra inicial
export const obtenerLetraInicial = (nombre) => {
  if (!nombre || nombre.trim() === "") return "?";
  return nombre.trim().charAt(0).toUpperCase();
};

// 🎨 Nueva función: obtener color según letra
export const obtenerColorLetra = (letraInicial) => {
  if (!letraInicial) return "bg-gray-500";

  const colores = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
    'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
    'bg-orange-500', 'bg-cyan-500', 'bg-lime-500', 'bg-amber-500'
  ];

  const indice = letraInicial.charCodeAt(0) % colores.length;
  return colores[indice];
};

// 🧩 Fallback: generar ícono con letra inicial
export const generarIconoLetra = (nombre) => {
  if (!nombre || nombre.trim() === "") {
    return (
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold bg-gray-500">
        ?
      </div>
    );
  }

  const letraInicial = obtenerLetraInicial(nombre);
  const color = obtenerColorLetra(letraInicial);

  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${color}`}>
      {letraInicial}
    </div>
  );
};

// 🌟 Función principal: usa el sistema híbrido
export const generarIcono = (nombre) => {
  const imagenRepo = obtenerImagenRepo(nombre);
  if (imagenRepo) {
    return (
      <img
        src={imagenRepo}
        alt={nombre}
        className="w-10 h-10 rounded-full object-cover border border-gray-300"
      />
    );
  }

  return generarIconoLetra(nombre);
};
