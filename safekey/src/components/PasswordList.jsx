import React, { useState, useEffect } from "react";
import PasswordForm from "./PasswordForm";
import { getPasswords } from "../api/passwords";
import {
  importPrivateKeyFromBase64,
  decryptWithPrivateKey,
  deriveMasterKeyFromPassword,
  decryptPrivateKeyWithMasterKey,
} from "../utils/crypto";
import { 
  obtenerImagenRepo, 
  obtenerColorLetra, 
  obtenerLetraInicial 
} from "../utils/iconUtils"; // ✅ Nuevo import

const ENC_STORAGE_KEY = "safekey_encrypted_private";

// Función para generar el ícono (ahora en el mismo archivo)
const generarIcono = (nombre) => {
  // Primero intentar con el repositorio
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
  
  // Si no está en el repo, usar ícono con letra
  const letraInicial = obtenerLetraInicial(nombre);
  const color = obtenerColorLetra(letraInicial);
  
  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${color}`}>
      {letraInicial}
    </div>
  );
};

const PasswordList = () => {
  const [passwords, setPasswords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [decryptedData, setDecryptedData] = useState(null);
  const [search, setSearch] = useState("");

  // Cargar contraseñas
  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const data = await getPasswords();
      setPasswords(data);
    } catch (err) {
      console.error("Error cargando contraseñas:", err);
    }
  };

  // Función para ver una contraseña
  const handleView = async (entry) => {
    try {
      const masterPassword = prompt("Ingresa tu contraseña maestra para descifrar (solo pruebas)");
      if (!masterPassword) return;

      const encStr = localStorage.getItem(ENC_STORAGE_KEY);
      if (!encStr) return alert("No hay clave privada cifrada en localStorage.");

      const { iv, data } = JSON.parse(encStr);
      const masterKey = await deriveMasterKeyFromPassword(masterPassword);
      const privateKeyBase64 = await decryptPrivateKeyWithMasterKey(masterKey, iv, data);
      const privateKey = await importPrivateKeyFromBase64(privateKeyBase64);

      const username = await decryptWithPrivateKey(privateKey, entry.username);
      const password = await decryptWithPrivateKey(privateKey, entry.password);

      setSelected(entry);
      setDecryptedData({ username, password });
    } catch (err) {
      console.error("Error descifrando:", err);
      alert("Falló el descifrado. Revisa la contraseña maestra o la clave almacenada.");
    }
  };

  const closeModal = () => {
    setSelected(null);
    setDecryptedData(null);
  };

  // Filtrar por búsqueda
  const filtered = passwords.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-3">
        <h2 className="text-2xl font-semibold text-gray-800">Contraseñas</h2>
        <input
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border border-gray-300 px-4 py-2 rounded-lg w-full md:w-80"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500">No hay contraseñas aún. Usa el botón + para agregar.</p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center space-x-3">
                {/* ✅ Ahora usa el sistema de repositorio + letras iniciales */}
                {generarIcono(p.title)}
                <div>
                  <p className="font-semibold text-gray-800">{p.title}</p>
                  <p className="text-sm text-gray-500">Último acceso reciente</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleView(p)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Ver
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setShowForm(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full w-14 h-14 text-3xl shadow-lg z-50 hover:bg-blue-700"
        aria-label="Agregar contraseña"
      >
        +
      </button>

      {/* Modal para agregar */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg">
            <PasswordForm
              onSave={async () => {
                await load();
                setShowForm(false);
              }}
              onClose={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {/* Modal de ver contraseña */}
      {selected && decryptedData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl text-gray-800">
            <h3 className="text-xl font-semibold mb-2">{selected.title}</h3>
            <p><strong>Usuario:</strong> {decryptedData.username}</p>
            <p className="mt-2"><strong>Contraseña:</strong> {decryptedData.password}</p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordList;