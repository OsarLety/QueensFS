import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Auth.css";

const Icons = {
  User: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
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
  Check: () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <polyline points="20 6 9 17 4 12" />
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
  X: () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, user, error } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [strength, setStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const checkStrength = (password: string) => {
    setStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*]/.test(password),
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "password") checkStrength(value);
  };

  const score = [
    strength.length,
    strength.uppercase,
    strength.lowercase,
    strength.number,
    strength.special,
  ].filter(Boolean).length;

  const getStrengthInfo = () => {
    if (score <= 2) return { label: "Débil", cls: "weak" };
    if (score <= 4) return { label: "Media", cls: "medium" };
    return { label: "Fuerte", cls: "strong" };
  };

  const info = getStrengthInfo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms || isLoading) return;
    if (formData.password !== formData.confirmPassword) return;
    setIsLoading(true);
    try {
      await register(formData);
    } catch {
      // handled by context
    } finally {
      setIsLoading(false);
    }
  };

  const passwordsMatch =
    formData.confirmPassword.length === 0 ||
    formData.password === formData.confirmPassword;
  const canSubmit =
    acceptTerms &&
    score >= 3 &&
    formData.password === formData.confirmPassword &&
    formData.name &&
    formData.email;

  const requirements: { key: keyof typeof strength; label: string }[] = [
    { key: "length", label: "8+ caracteres" },
    { key: "uppercase", label: "Mayúscula (A-Z)" },
    { key: "lowercase", label: "Minúscula (a-z)" },
    { key: "number", label: "Número (0-9)" },
    { key: "special", label: "Especial (!@#$%)" },
  ];

  return (
    <div className="auth-page">
      {/* Visual Panel */}
      <aside className="auth-visual" style={{ backgroundImage: "none" }}>
        <div
          className="auth-visual-bg"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200')",
          }}
        />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-logo">
          <span className="brand-name">Fashion Star</span>
          <span className="brand-tagline">Luxury Dropshipping</span>
        </div>
        <div className="auth-visual-content">
          <h2 className="auth-visual-headline">
            Tu viaje hacia
            <br />
            <em>el Estilo Comienza</em>
          </h2>
          <p className="auth-visual-text">
            Únete a miles de clientes que ya disfrutan de moda exclusiva
            entregada en su puerta.
          </p>
          <div className="auth-visual-badges">
            <span className="auth-visual-badge">
              <svg
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Acceso VIP
            </span>
            <span className="auth-visual-badge">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              100% Seguro
            </span>
            <span className="auth-visual-badge">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Registro en 2 min
            </span>
          </div>
        </div>
      </aside>

      {/* Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                color: "var(--obsidian)",
                display: "none",
                textAlign: "center",
                marginBottom: "1.5rem",
              }}
            >
              Fashion Star
            </span>
            <h1 className="auth-form-title">Crear cuenta</h1>
            <p className="auth-form-subtitle">
              Únete y descubre moda exclusiva
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              <span className="alert-icon">
                <Icons.Warning />
              </span>
              <div className="alert-content">
                <span>{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">Nombre completo</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.User />
                </span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="María García"
                  required
                  autoComplete="name"
                />
              </div>
            </div>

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
                  style={{ paddingRight: "2.75rem" }}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Icons.EyeClosed /> : <Icons.EyeOpen />}
                </button>
              </div>

              {formData.password && (
                <div className="password-strength">
                  <div className="strength-row">
                    <div className="strength-bars">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`strength-bar-segment${
                            i <= score ? ` filled ${info.cls}` : ""
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`strength-label ${info.cls}`}>
                      {info.label}
                    </span>
                  </div>
                  <div className="requirements-grid">
                    {requirements.map((req) => (
                      <div
                        key={req.key}
                        className={`requirement${
                          strength[req.key] ? " valid" : ""
                        }`}
                      >
                        {strength[req.key] ? <Icons.Check /> : <Icons.X />}
                        {req.label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmar contraseña</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Icons.Lock />
                </span>
                <input
                  type={showConfirm ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  style={{ paddingRight: "2.75rem" }}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <Icons.EyeClosed /> : <Icons.EyeOpen />}
                </button>
              </div>
              {!passwordsMatch && (
                <span className="field-error">
                  <Icons.X /> Las contraseñas no coinciden
                </span>
              )}
            </div>

            <label className="terms-label">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
              />
              <span>
                Acepto los <Link to="/terms">Términos y Condiciones</Link> y la{" "}
                <Link to="/privacy">Política de Privacidad</Link>
              </span>
            </label>

            <button
              type="submit"
              className="auth-button"
              disabled={!canSubmit || isLoading}
            >
              {isLoading ? (
                <span className="btn-loading">
                  <span className="spinner" />
                  Creando cuenta...
                </span>
              ) : (
                <span>Crear cuenta gratis</span>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <span>¿Ya tienes cuenta?</span>
            <Link to="/login" className="auth-link">
              Iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
