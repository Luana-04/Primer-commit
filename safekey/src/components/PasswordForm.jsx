import React, { useState } from "react";
import { savePassword } from "../api/passwords";
import {
  generateRSAKeyPair,
  exportPublicKeyToBase64,
  exportPrivateKeyToBase64,
  importPublicKeyFromBase64,
  encryptWithPublicKey,
  deriveMasterKeyFromPassword,
  encryptPrivateKeyWithMasterKey,
} from "../utils/crypto";

const ENC_STORAGE_KEY = "safekey_encrypted_private";

export default function PasswordForm({ onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [masterPassword, setMasterPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let publicKeyBase64 = null;

      const existing = localStorage.getItem(ENC_STORAGE_KEY);
      if (!existing) {
        // Generar par RSA y guardar privateKey cifrada
        const kp = await generateRSAKeyPair();
        publicKeyBase64 = await exportPublicKeyToBase64(kp.publicKey);

        if (!masterPassword) {
          alert("Ingresa una contraseña maestra para cifrar tu clave privada (solo pruebas).");
          return;
        }
        const privateKeyBase64 = await exportPrivateKeyToBase64(kp.privateKey);
        const masterKey = await deriveMasterKeyFromPassword(masterPassword);
        const encrypted = await encryptPrivateKeyWithMasterKey(masterKey, privateKeyBase64);
        localStorage.setItem(ENC_STORAGE_KEY, JSON.stringify(encrypted));
      } else {
        // Si ya existe, intenta leer publicKey desde cada entry o preguntarle al usuario
        // Para simplicidad, pedimos al usuario pegar su publicKey (solo pruebas)
        const pk = prompt("Pega tu publicKey (base64) para cifrar estos datos (solo pruebas):");
        if (!pk) {
          alert("Necesitamos la publicKey para cifrar.");
          return;
        }
        publicKeyBase64 = pk;
      }

      // Importar publicKey y cifrar campos
      const publicKey = await importPublicKeyFromBase64(publicKeyBase64);
      const encUsername = await encryptWithPublicKey(publicKey, username);
      const encPassword = await encryptWithPublicKey(publicKey, password);

      const payload = {
        title,
        username: encUsername,
        password: encPassword,
        publicKey: publicKeyBase64,
      };

      await savePassword(payload);

      // limpiar y cerrar
      setTitle("");
      setUsername("");
      setPassword("");
      setMasterPassword("");
      onSave && onSave();
    } catch (err) {
      console.error("Error al guardar:", err);
      alert("Error al guardar (ver consola)");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <h3 className="text-xl font-semibold">Nueva contraseña</h3>

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-gray-800 px-3 py-2 rounded"
        required
      />

      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full bg-gray-800 px-3 py-2 rounded"
        required
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full bg-gray-800 px-3 py-2 rounded"
        required
      />

      {/* Solo requerido la primera vez que generás la privateKey */}
      <input
        type="password"
        placeholder="Contraseña maestra (para cifrar privateKey)"
        value={masterPassword}
        onChange={(e) => setMasterPassword(e.target.value)}
        className="w-full bg-gray-800 px-3 py-2 rounded"
      />

      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 bg-gray-700 py-2 rounded">
          Cancelar
        </button>
        <button type="submit" className="flex-1 bg-blue-600 py-2 rounded">
          Guardar Contraseña
        </button>
      </div>
    </form>
  );
}