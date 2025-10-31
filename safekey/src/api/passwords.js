// src/api/passwords.js
// Simula llamadas al backend (por ahora usa localStorage)

const STORAGE_KEY = "safekey_passwords";

export async function getPasswords() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export async function savePassword(entry) {
  const passwords = await getPasswords();
  passwords.push({
    id: Date.now(),
    ...entry,
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(passwords));
  return entry;
}

export async function deletePassword(id) {
  const passwords = await getPasswords();
  const updated = passwords.filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}