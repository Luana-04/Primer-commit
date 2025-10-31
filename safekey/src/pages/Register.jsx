import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (Object.values(form).some((v) => v === "")) {
      setError("Todos los campos son obligatorios");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    const users = JSON.parse(localStorage.getItem("usuarios")) || [];
    const userExists = users.find((u) => u.email === form.email);

    if (userExists) {
      setError("Ya existe un usuario con ese correo");
      return;
    }

    const newUser = {
      nombre: form.nombre,
      apellido: form.apellido,
      email: form.email,
      password: form.password,
    };

    // 🔹 CAMBIO: Guardar usuario como activo directamente (saltar verificación)
    users.push(newUser);
    localStorage.setItem("usuarios", JSON.stringify(users));
    localStorage.setItem("usuarioActivo", JSON.stringify(newUser));

    // 🔹 Redirige directamente al Home
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96">
        <h2 className="text-center text-xl font-bold mb-6">
          Registro de usuario
        </h2>
        <form onSubmit={handleRegister} className="flex flex-col space-y-3">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            className="border-b border-gray-400 p-2 bg-transparent focus:outline-none"
            onChange={handleChange}
          />
          <input
            type="text"
            name="apellido"
            placeholder="Apellido"
            className="border-b border-gray-400 p-2 bg-transparent focus:outline-none"
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border-b border-gray-400 p-2 bg-transparent focus:outline-none"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            className="border-b border-gray-400 p-2 bg-transparent focus:outline-none"
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar Contraseña"
            className="border-b border-gray-400 p-2 bg-transparent focus:outline-none"
            onChange={handleChange}
          />
          {error && <p className="text-red-600 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="bg-gray-700 text-white py-2 rounded-full hover:bg-gray-800 transition"
          >
            Registrar
          </button>
        </form>
        <p className="text-center text-sm mt-4">
          ¿Ya tienes cuenta?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}