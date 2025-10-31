import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Verification from "./pages/Verification";
import Home from "./pages/Home";
import Alerts from "./pages/Alerts";
import Password from "./pages/Password";
import Profile from "./pages/Profile";

export default function App() {
  const usuarioActivo = () => {
    try {
      const user = localStorage.getItem("usuarioActivo");
      return user && user !== "null" && user !== "undefined";
    } catch {
      return false;
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verification" element={<Verification />} />
      <Route
        path="/home"
        element={usuarioActivo() ? <Home /> : <Navigate to="/" />}
      />
      <Route
        path="/alerts"
        element={usuarioActivo() ? <Alerts /> : <Navigate to="/" />}
      />
      <Route
        path="/passwords"
        element={usuarioActivo() ? <Password /> : <Navigate to="/" />}
      />
      <Route
        path="/profile"
        element={usuarioActivo() ? <Profile /> : <Navigate to="/" />}
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}