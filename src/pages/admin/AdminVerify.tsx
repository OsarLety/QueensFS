import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminVerify.css";

// Iconos vectoriales outline minimalistas
const Icons = {
  Lock: () => (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Clock: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  AlertCircle: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <circle cx="12" cy="16" r="0.5" fill="currentColor" />
    </svg>
  ),
};

// PIN válido para pruebas
const VALID_PIN = "123456";

const AdminVerify: React.FC = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Verificar que viene del paso 1
  useEffect(() => {
    const step1Completed = localStorage.getItem("admin_step1_completed");
    const isAuthenticated =
      localStorage.getItem("admin_authenticated") === "true";
    const user = localStorage.getItem("fashionstar_admin_user");

    // Si ya está completamente autenticado, ir al dashboard
    if (isAuthenticated && user) {
      navigate("/admin/dashboard", { replace: true });
      return;
    }

    // Si no completó el paso 1, redirigir al login
    if (!step1Completed) {
      navigate("/admin/login", { replace: true });
      return;
    }
  }, [navigate]);

  // Timer para reenvío
  useEffect(() => {
    if (resendTimer > 0 && !canResend) {
      const timer = setTimeout(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
  }, [resendTimer, canResend]);

  // Auto-focus al primer input
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handlePinChange = (index: number, value: string) => {
    if (value && !/^\d+$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value.slice(0, 1);
    setPin(newPin);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verificar cuando se completa el último dígito
    if (index === 5 && value) {
      const fullPin = newPin.join("");
      if (fullPin.length === 6) {
        verifyPin(fullPin);
      }
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);

    if (!/^\d+$/.test(pastedData)) return;

    const newPin = [...pin];
    for (let i = 0; i < pastedData.length; i++) {
      if (i < 6) newPin[i] = pastedData[i];
    }
    setPin(newPin);

    const lastIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastIndex]?.focus();

    // Auto-verificar si se pegaron 6 dígitos
    if (pastedData.length === 6) {
      setTimeout(() => verifyPin(pastedData), 100);
    }
  };

  const verifyPin = (pinToVerify: string = pin.join("")) => {
    if (pinToVerify.length !== 6) {
      setError("Ingrese el código completo de 6 dígitos");
      return;
    }

    if (pinToVerify === VALID_PIN) {
      // ✅ PASO 2 EXITOSO

      // Obtener el usuario guardado en el paso 1
      const savedUser = localStorage.getItem("fashionstar_admin_user");
      let adminUser;

      if (savedUser) {
        adminUser = JSON.parse(savedUser);
      } else {
        // Si no existe, crear uno por defecto
        adminUser = {
          id: "1",
          name: "Administrador",
          email: "admin@fashionstar.com",
          role: "super_admin",
          permissions: ["*"],
          createdAt: new Date().toISOString(),
        };
      }

      // Guardar TODOS los datos de autenticación
      localStorage.setItem("fashionstar_admin_user", JSON.stringify(adminUser));
      localStorage.setItem(
        "fashionstar_admin_token",
        "final_token_" + Date.now()
      );
      localStorage.setItem(
        "fashionstar_admin_refresh",
        "refresh_token_" + Date.now()
      );

      // Marcar como completamente autenticado
      localStorage.setItem("admin_authenticated", "true");

      // Limpiar paso 1
      localStorage.removeItem("admin_step1_completed");

      // Mostrar mensaje de éxito y navegar
      alert("¡Verificación exitosa! Bienvenido al panel de administración.");
      navigate("/admin/dashboard", { replace: true });
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= 3) {
        // Limpiar todo y redirigir al login
        localStorage.removeItem("admin_step1_completed");
        localStorage.removeItem("admin_authenticated");
        localStorage.removeItem("fashionstar_admin_user");
        localStorage.removeItem("fashionstar_admin_token");
        localStorage.removeItem("fashionstar_admin_refresh");

        alert("Demasiados intentos fallidos. Inicie sesión nuevamente.");
        navigate("/admin/login", { replace: true });
      } else {
        setError(`Código incorrecto. Intento ${newAttempts} de 3`);
        setPin(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    }
  };

  const handleResend = () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(60);

    alert("Código reenviado a admin@fashionstar.com");

    setPin(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  const handleCancel = () => {
    // Limpiar todo y volver al login
    localStorage.removeItem("admin_step1_completed");
    localStorage.removeItem("admin_authenticated");
    localStorage.removeItem("fashionstar_admin_user");
    localStorage.removeItem("fashionstar_admin_token");
    localStorage.removeItem("fashionstar_admin_refresh");

    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="verify-backdrop">
      <div className="verify-modal">
        <div className="verify-icon">
          <Icons.Lock />
        </div>

        <h2>Verificación en dos pasos</h2>
        <p className="verify-description">
          Hemos enviado un código a<br />
          <strong>admin@fashionstar.com</strong>
        </p>

        {error && (
          <div className="verify-alert">
            <Icons.AlertCircle />
            <span>{error}</span>
          </div>
        )}

        <div className="pin-inputs" onPaste={handlePaste}>
          {pin.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePinChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="pin-digit"
              autoComplete="off"
            />
          ))}
        </div>

        <button
          className="verify-button"
          onClick={() => verifyPin()}
          disabled={pin.join("").length !== 6}
        >
          VERIFICAR Y ACCEDER
        </button>

        <div className="resend-section">
          <p className="resend-text">¿No recibiste el código?</p>
          <button
            className={`resend-button ${canResend ? "active" : ""}`}
            onClick={handleResend}
            disabled={!canResend}
          >
            Reenviar código {!canResend && `(${resendTimer}s)`}
          </button>
        </div>

        <button className="cancel-link" onClick={handleCancel}>
          ← Volver al inicio de sesión
        </button>
      </div>
    </div>
  );
};

export default AdminVerify;
