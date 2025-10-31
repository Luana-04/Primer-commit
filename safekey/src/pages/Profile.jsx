import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [usuario, setUsuario] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    nickname: "",
    telefono: "",
  });
  const [foto, setFoto] = useState(null);
  const [fotoPreview, setFotoPreview] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("usuarioActivo"));
    if (!userData) {
      navigate("/");
      return;
    }
    setUsuario(userData);
    setForm({
      nombre: userData.nombre || "",
      apellido: userData.apellido || "",
      email: userData.email || "",
      nickname: userData.nickname || "",
      telefono: userData.telefono || "",
    });
    setFotoPreview(userData.foto || "");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const usuarioActualizado = {
      ...usuario,
      ...form,
      foto: fotoPreview,
    };

    // Actualizar en localStorage
    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioActualizado));
    
    // Actualizar en la lista de usuarios
    const users = JSON.parse(localStorage.getItem("usuarios")) || [];
    const updatedUsers = users.map(u => 
      u.email === usuario.email ? usuarioActualizado : u
    );
    localStorage.setItem("usuarios", JSON.stringify(updatedUsers));

    setMensaje("Perfil actualizado correctamente");
    setTimeout(() => setMensaje(""), 3000);
  };

  const handleEliminarCuenta = () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.")) {
      const users = JSON.parse(localStorage.getItem("usuarios")) || [];
      const updatedUsers = users.filter(u => u.email !== usuario.email);
      localStorage.setItem("usuarios", JSON.stringify(updatedUsers));
      localStorage.removeItem("usuarioActivo");
      navigate("/");
    }
  };

  if (!usuario) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Mi Perfil</h2>

          {/* Foto de perfil */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative">
              <img
                src={fotoPreview || "/default-avatar.png"}
                alt="Foto de perfil"
                className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
              />
              <label htmlFor="foto" className="absolute bottom-0 right-0 bg-gray-700 text-white p-1 rounded-full cursor-pointer hover:bg-gray-800">
                ✏️
              </label>
              <input
                type="file"
                id="foto"
                accept="image/*"
                onChange={handleFotoChange}
                className="hidden"
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">Haz clic en el ícono para cambiar foto</p>
          </div>

          {mensaje && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {mensaje}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className="w-full border-b border-gray-400 p-2 bg-transparent focus:outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Apellido
                </label>
                <input
                  type="text"
                  name="apellido"
                  value={form.apellido}
                  onChange={handleChange}
                  className="w-full border-b border-gray-400 p-2 bg-transparent focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border-b border-gray-400 p-2 bg-transparent focus:outline-none focus:border-yellow-500"
                disabled
              />
              <p className="text-xs text-gray-500 mt-1">El email no se puede modificar</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nickname
                </label>
                <input
                  type="text"
                  name="nickname"
                  value={form.nickname}
                  onChange={handleChange}
                  placeholder="Tu nombre de usuario"
                  className="w-full border-b border-gray-400 p-2 bg-transparent focus:outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="+54 9 11 1234-5678"
                  className="w-full border-b border-gray-400 p-2 bg-transparent focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gray-700 text-white py-3 rounded-full hover:bg-gray-800 transition"
              >
                Guardar Cambios
              </button>
              <button
                type="button"
                onClick={() => navigate("/home")}
                className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-full hover:bg-gray-400 transition"
              >
                Cancelar
              </button>
            </div>
          </form>

          <div className="border-t mt-8 pt-6">
            <div className="space-y-3">
              <button
                onClick={handleEliminarCuenta}
                className="w-full bg-red-600 text-white py-3 rounded-full hover:bg-red-700 transition"
              >
                Eliminar Cuenta
              </button>
              
              <button
                onClick={() => {
                  localStorage.removeItem("usuarioActivo");
                  navigate("/");
                }}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-full hover:bg-gray-300 transition"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}