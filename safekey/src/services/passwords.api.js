// Servicio para interactuar con la API. En producción, implementa endpoints en tu backend (Express/Nest/etc) que trabajen con PostgreSQL.
// Aquí hay un placeholder que usa fetch a /api/passwords.

const API_BASE = "/api/passwords";

async function handleResponse(res) {
  if (!res.ok) throw new Error("API error");
  return res.json();
}

export async function list() {
  try {
    const res = await fetch(API_BASE);
    return handleResponse(res);
  } catch (e) {
    // fallback: devolver datos de demo si la API no está disponible
    return [
      {
        id: 1,
        title: "Gmail",
        username: "usuario@gmail.com",
        password: "•••••••",
        notes: "",
      },
      {
        id: 2,
        title: "GitHub",
        username: "dev",
        password: "•••••••",
        notes: "",
      },
    ];
  }
}

export async function create(payload) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function update(id, payload) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function remove(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
  return true;
}
