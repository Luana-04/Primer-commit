import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Verification() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  
  const inputRefs = useRef([]);

  const userEmail = location.state?.email || JSON.parse(localStorage.getItem("usuarioPendiente"))?.email;

  useEffect(() => {
    if (!userEmail) {
      navigate("/register");
      return;
    }

    sendVerificationCode();
    
    const timer = setInterval(() => {
      setTimeLeft((time) => {
        if (time <= 1) {
          setCanResend(true);
          return 0;
        }
        return time - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [userEmail, navigate]);

  const sendVerificationCode = () => {
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem("verificationCode", verificationCode);
    localStorage.setItem("verificationEmail", userEmail);

    console.log("📧 Código de verificación:", verificationCode);
    
    setTimeLeft(60);
    setCanResend(false);
    setError("");
  };

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const enteredCode = code.join("");
    const savedCode = localStorage.getItem("verificationCode");

    if (enteredCode === savedCode) {
      const pendingUser = JSON.parse(localStorage.getItem("usuarioPendiente"));
      
      if (pendingUser) {
        const users = JSON.parse(localStorage.getItem("usuarios")) || [];
        users.push(pendingUser);
        localStorage.setItem("usuarios", JSON.stringify(users));
        localStorage.setItem("usuarioActivo", JSON.stringify(pendingUser));
        
        localStorage.removeItem("usuarioPendiente");
        localStorage.removeItem("verificationCode");
        localStorage.removeItem("verificationEmail");
      }
      
      navigate("/home");
    } else {
      setError("Código incorrecto. Intenta nuevamente.");
    }
  };

  if (!userEmail) {
    return <div>Redirigiendo...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96">
        <h2 className="text-center text-xl font-bold mb-6">
          Verificación de cuenta
        </h2>
        
        <p className="text-center text-gray-600 mb-6">
          Ingresa el código que recibiste al mail <strong>{userEmail}</strong>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
          <div className="flex justify-center gap-2">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-10 h-10 border-b-2 border-gray-400 text-center text-lg font-semibold bg-transparent focus:outline-none focus:border-yellow-500"
              />
            ))}
          </div>

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="bg-gray-700 text-white py-2 rounded-full hover:bg-gray-800 transition"
          >
            Enviar
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={sendVerificationCode}
              disabled={!canResend}
              className={`text-sm ${
                canResend ? "text-blue-600 hover:underline" : "text-gray-400"
              }`}
            >
              {canResend ? "Enviar otra vez el código" : `Reenviar en ${timeLeft}s`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}