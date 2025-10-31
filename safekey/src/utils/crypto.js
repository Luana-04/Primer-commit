// src/utils/crypto.js
// Funciones utilitarias para Web Crypto API:
// - RSA-OAEP para cifrado asimétrico (publicKey encrypt, privateKey decrypt).
// - PBKDF2 -> deriveKey para generar clave maestra AES-GCM para cifrar privateKey.
// - Export / Import de claves a Base64 (spki / pkcs8).

/* Helpers base64/binary */
function bufToBase64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}
function base64ToBuf(base64) {
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

/* ----- Master key derivation (from user password) ----- */
// Deriva una clave AES-GCM a partir de una contraseña (PBKDF2)
export async function deriveMasterKeyFromPassword(password, salt = "SafeKey-Salt-V1") {
  const enc = new TextEncoder();
  const pwKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );

  const masterKey = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: enc.encode(salt),
      iterations: 200000,
      hash: "SHA-256",
    },
    pwKey,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
  return masterKey;
}

/* ----- RSA key pair generation and export/import ----- */
export async function generateRSAKeyPair() {
  const kp = await crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 4096,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"]
  );
  return kp; // { publicKey, privateKey }
}

export async function exportPublicKeyToBase64(publicKey) {
  const spki = await crypto.subtle.exportKey("spki", publicKey);
  return bufToBase64(spki);
}
export async function exportPrivateKeyToBase64(privateKey) {
  const pkcs8 = await crypto.subtle.exportKey("pkcs8", privateKey);
  return bufToBase64(pkcs8);
}

export async function importPublicKeyFromBase64(spkiBase64) {
  const bin = base64ToBuf(spkiBase64).buffer;
  return crypto.subtle.importKey(
    "spki",
    bin,
    { name: "RSA-OAEP", hash: "SHA-256" },
    true,
    ["encrypt"]
  );
}
export async function importPrivateKeyFromBase64(pkcs8Base64) {
  const bin = base64ToBuf(pkcs8Base64).buffer;
  return crypto.subtle.importKey(
    "pkcs8",
    bin,
    { name: "RSA-OAEP", hash: "SHA-256" },
    true,
    ["decrypt"]
  );
}

/* ----- Asymmetric encryption (RSA-OAEP) ----- */
// Cifrar con la clave pública (publicKey importada)
export async function encryptWithPublicKey(publicKey, text) {
  const encoded = new TextEncoder().encode(text);
  const encrypted = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, publicKey, encoded);
  return bufToBase64(encrypted);
}

// Descifrar con la clave privada (privateKey importada)
export async function decryptWithPrivateKey(privateKey, base64Encrypted) {
  const data = base64ToBuf(base64Encrypted);
  const decrypted = await crypto.subtle.decrypt({ name: "RSA-OAEP" }, privateKey, data.buffer);
  return new TextDecoder().decode(decrypted);
}

/* ----- Encrypt/Decrypt privateKey material using masterKey (AES-GCM) ----- */
// Cifra el pkcs8 (base64) para guardarlo en localStorage.
// Devuelve { iv, data } en base64
export async function encryptPrivateKeyWithMasterKey(masterKey, privateKeyBase64) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(privateKeyBase64); // el contenido a cifrar es texto base64
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, masterKey, encoded);
  return {
    iv: bufToBase64(iv.buffer),
    data: bufToBase64(encrypted),
  };
}

// Decifra la privateKey base64 guardada (devuelve el base64 del pkcs8)
export async function decryptPrivateKeyWithMasterKey(masterKey, ivBase64, encryptedBase64) {
  const iv = base64ToBuf(ivBase64);
  const encrypted = base64ToBuf(encryptedBase64);
  const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, masterKey, encrypted.buffer);
  return new TextDecoder().decode(decrypted); // esto es el privateKey pkcs8 en base64
}