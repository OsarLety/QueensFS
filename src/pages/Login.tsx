import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Auth.css";

const Icons = {
  Email: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  EyeOpen: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  EyeClosed: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ),
  Shield: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  LockSmall: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Warning: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Star: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Shipping: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  Return: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 .49-3.86" />
    </svg>
  ),
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, user, error } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTime, setLockTime] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isLocked && lockTime > 0) {
      timer = setInterval(() => {
        setLockTime((prev) => {
          if (prev <= 1) {
            setIsLocked(false);
            setAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isLocked, lockTime]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked || isLoading) return;
    setIsLoading(true);
    try {
      await login(formData);
      setAttempts(0);
    } catch {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= 3) {
        setIsLocked(true);
        setLockTime(60);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Visual Panel */}
      <aside className="auth-visual">
        <div className="auth-visual-bg" />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-logo">
          <span className="brand-name">Fashion Star</span>
          <span className="brand-tagline">Luxury Dropshipping</span>
        </div>
        <div className="auth-visual-content">
          <h2 className="auth-visual-headline">
            Moda que
            <br />
            <em>Define tu Esencia</em>
          </h2>
          <p className="auth-visual-text">
            Accede a miles de productos premium seleccionados para elevar tu
            estilo de vida.
          </p>
          <div className="auth-visual-badges">
            <span className="auth-visual-badge">
              <Icons.Shipping /> Envío Express
            </span>
            <span className="auth-visual-badge">
              <Icons.Shield /> Pago Seguro
            </span>
            <span className="auth-visual-badge">
              <Icons.Return /> 30 días devolución
            </span>
          </div>
        </div>
      </aside>

      {/* Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <div className="auth-mobile-logo">
              <span
                className="brand-name"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  color: "var(--obsidian)",
                  display: "block",
                  textAlign: "center",
                  marginBottom: "1.5rem",
                }}
              >
                Fashion Star
              </span>
            </div>
            <h1 className="auth-form-title">Bienvenido de nuevo</h1>
            <p className="auth-form-subtitle">
              Inicia sesión en tu cuenta para continuar
            </p>
          </div>

          {isLocked && (
            <div className="alert alert-warning">
              <span className="alert-icon">
                <Icons.Warning />
              </span>
              <div className="alert-content">
                <strong>Cuenta temporalmente bloqueada</strong>
                <span>
                  Demasiados intentos fallidos. Espera{" "}
                  <strong>{lockTime}s</strong> antes de intentar de nuevo.
                </span>
              </div>
            </div>
          )}

          {error && !isLocked && (
            <div className="alert alert-error">
              <span className="alert-icon">
                <Icons.Warning />
              </span>
              <div className="alert-content">
                <span>{error}</span>
                {attempts > 0 && attempts < 3 && (
                  <span>
                    Intentos restantes: <strong>{3 - attempts}</strong>
                  </span>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.Email />
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                  disabled={isLocked}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.Lock />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  disabled={isLocked}
                  autoComplete="current-password"
                  style={{ paddingRight: "2.75rem" }}
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Icons.EyeClosed /> : <Icons.EyeOpen />}
                </button>
              </div>
            </div>

            <div className="form-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Recordarme</span>
              </label>
              <Link to="/forgot-password" className="forgot-link">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              className="auth-button"
              disabled={isLocked || isLoading}
            >
              {isLoading ? (
                <span className="btn-loading">
                  <span className="spinner" />
                  Verificando...
                </span>
              ) : (
                <span>Iniciar sesión</span>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <span>¿No tienes cuenta?</span>
            <Link to="/register" className="auth-link">
              Crear cuenta
            </Link>
          </div>

          <div className="security-badges">
            <div className="security-badge">
              <Icons.LockSmall />
              <span>Conexión cifrada SSL</span>
            </div>
            <div className="badge-divider" />
            <div className="security-badge">
              <Icons.Shield />
              <span>Protección fuerza bruta</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
