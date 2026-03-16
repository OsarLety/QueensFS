import React, { useState, useEffect } from "react";
import { IcAlert } from "./Icons";
import "./AuthModal.css";

const Icons = {
  Email: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Password: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Eye: ({ open }: { open: boolean }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {open ? (
        <>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      )}
    </svg>
  ),
  User: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
};

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any) => void; // Corregido: antes era onLoginSuccess
  triggerAction?: "favorite" | "cart" | "buy" | "profile";
}

const users = [
  {
    email: "admin@fashionstar.com",
    password: "Admin123!",
    name: "Administrador",
    role: "admin",
    requires2FA: true,
    pin: "123456",
  },
  {
    email: "cliente@email.com",
    password: "cliente123",
    name: "Ana García",
    role: "cliente",
    requires2FA: false,
  },
];

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  triggerAction,
}) => {
  const [mode, setMode] = useState<"login" | "register" | "pin">("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [tempUser, setTempUser] = useState<any>(null);
  const [pin, setPin] = useState(["", "", "", "", "", ""]);

  useEffect(() => {
    if (!isOpen) {
      setMode("login");
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      setError("");
      setPin(["", "", "", "", "", ""]);
      setTempUser(null);
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const user = users.find((u) => u.email === formData.email);
      if (!user || user.password !== formData.password) {
        setError("Credenciales incorrectas");
        setIsLoading(false);
        return;
      }
      setTempUser(user);
      if (user.requires2FA) {
        setMode("pin");
      } else {
        localStorage.setItem(
          "currentUser",
          JSON.stringify({ ...user, isLoggedIn: true })
        );
        onSuccess(user);
        onClose();
      }
      setIsLoading(false);
    }, 1000);
  };

  const verifyPin = () => {
    if (pin.join("") === tempUser?.pin) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ ...tempUser, isLoggedIn: true })
      );
      onSuccess(tempUser);
      onClose();
    } else {
      setError("PIN incorrecto");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auth-modal-header">
          <h2>FASHION STAR</h2>
          <p>
            {mode === "login"
              ? "Inicia sesión"
              : mode === "register"
              ? "Crea tu cuenta"
              : "Verificación PIN"}
          </p>
        </div>

        {error && (
          <div className="auth-error">
            <span className="auth-error-icon">
              <IcAlert size={15} strokeWidth={1.8} />
            </span>{" "}
            {error}
          </div>
        )}

        {mode === "login" && (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="form-group">
              <label>EMAIL</label>
              <div className="input-wrapper">
                <Icons.Email />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>CONTRASEÑA</label>
              <div className="input-wrapper">
                <Icons.Password />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <button type="submit" className="auth-button" disabled={isLoading}>
              {isLoading ? "Cargando..." : "Entrar"}
            </button>
            <p className="auth-footer">
              ¿No tienes cuenta?{" "}
              <button type="button" onClick={() => setMode("register")}>
                Regístrate
              </button>
            </p>
          </form>
        )}

        {mode === "pin" && (
          <div className="pin-modal">
            <div className="pin-inputs">
              {pin.map((d, i) => (
                <input
                  key={i}
                  className="pin-digit"
                  maxLength={1}
                  value={d}
                  onChange={(e) => {
                    const newPin = [...pin];
                    newPin[i] = e.target.value;
                    setPin(newPin);
                  }}
                />
              ))}
            </div>
            <button className="pin-button" onClick={verifyPin}>
              Verificar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
