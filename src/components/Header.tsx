import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../context/CartContext";
import { useGeneralConfig } from "../context/SiteConfigContext";
import "./Header.css";

const Ic = {
  Search: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Heart: () => (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Cart: () => (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  User: () => (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Admin: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Truck: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  Trending: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Menu: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Logout: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  Package: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  Settings: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  Eye: ({ open }: { open: boolean }) =>
    open ? (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ) : (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ),
};

/* ── Login Modal ─────────────────────────────────────────────────── */
const LoginModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { storeName } = useGeneralConfig();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      onClose();
      const s = localStorage.getItem("fs_user");
      if (s && JSON.parse(s).role === "admin") navigate("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  const iS: React.CSSProperties = {
    border: "1px solid rgba(0,0,0,0.15)",
    padding: "0.7rem 1rem",
    fontFamily: "Jost, sans-serif",
    color: "#0a0a0a",
    background: "#fff",
    fontSize: "0.88rem",
    outline: "none",
    width: "100%",
    transition: "border-color 0.2s",
    fontWeight: 300,
  };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "rgba(0,0,0,0.55)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        animation: "lmFade .15s ease",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2.5rem",
          width: "100%",
          maxWidth: "370px",
          boxShadow: "0 24px 80px rgba(0,0,0,0.22)",
          position: "relative",
          border: "1px solid rgba(0,0,0,0.08)",
          animation: "lmUp .2s ease",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "none",
            border: "1px solid rgba(0,0,0,0.1)",
            width: 28,
            height: 28,
            cursor: "pointer",
            color: "#888",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ic.X />
        </button>
        <div style={{ marginBottom: "1.75rem", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "Cormorant Garamond,serif",
              fontSize: "1.4rem",
              fontWeight: 300,
              color: "#0a0a0a",
              letterSpacing: "0.06em",
            }}
          >
            {storeName}
          </div>
          <p
            style={{
              fontSize: "0.65rem",
              color: "#888",
              marginTop: 6,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 400,
            }}
          >
            Accede a tu cuenta
          </p>
        </div>
        {error && (
          <div
            style={{
              background: "rgba(192,57,43,0.06)",
              border: "1px solid rgba(192,57,43,0.2)",
              padding: "0.65rem 1rem",
              color: "#c0392b",
              fontSize: "0.78rem",
              marginBottom: "1.1rem",
              fontWeight: 300,
            }}
          >
            {error}
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}
          >
            <label
              style={{
                fontSize: "0.58rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#888",
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              autoFocus
              style={iS}
              onFocus={(e) => (e.target.style.borderColor = "#b8973a")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.15)")}
            />
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}
          >
            <label
              style={{
                fontSize: "0.58rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#888",
              }}
            >
              Contraseña
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ ...iS, paddingRight: "2.75rem" }}
                onFocus={(e) => (e.target.style.borderColor = "#b8973a")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(0,0,0,0.15)")
                }
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                style={{
                  position: "absolute",
                  right: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#aaa",
                }}
              >
                <Ic.Eye open={showPw} />
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#0a0a0a",
              color: "#fff",
              border: "none",
              padding: "0.85rem 1.5rem",
              fontFamily: "Jost,sans-serif",
              fontWeight: 500,
              fontSize: "0.65rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "0.25rem",
              opacity: loading ? 0.65 : 1,
              transition: "background .2s",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.background = "#222";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0a0a0a";
            }}
          >
            {loading ? "Iniciando…" : "Iniciar sesión"}
          </button>
        </form>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "1rem",
          }}
        >
          <Link
            to="/forgot-password"
            onClick={onClose}
            style={{
              fontSize: "0.72rem",
              color: "#888",
              fontWeight: 300,
              textDecoration: "none",
            }}
          >
            ¿Olvidaste tu contraseña?
          </Link>
          <Link
            to="/register"
            onClick={onClose}
            style={{
              fontSize: "0.72rem",
              color: "#b8973a",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Crear cuenta
          </Link>
        </div>
      </div>
      <style>{`@keyframes lmFade{from{opacity:0}to{opacity:1}} @keyframes lmUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
};

/* ── MAIN HEADER ──────────────────────────────────────────────────── */
const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems: cartCount } = useCart();
  const { storeName, storeTagline } = useGeneralConfig();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      )
        setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 80);
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal("");
    }
  };

  const navLinks = [
    { to: "/", label: "Inicio", icon: null, accent: false },
    { to: "/categories", label: "Colección", icon: null, accent: false },
    { to: "/trends", label: "Tendencias", icon: <Ic.Trending />, accent: true },
    { to: "/about", label: "Nosotros", icon: null, accent: false },
    { to: "/contact", label: "Contacto", icon: null, accent: false },
    { to: "/tracking", label: "Rastrear", icon: <Ic.Truck />, accent: false },
  ];

  const menuItems =
    user?.role === "admin"
      ? [{ to: "/admin/dashboard", label: "Panel Admin", icon: <Ic.Admin /> }]
      : [
          { to: "/orders", label: "Mis Pedidos", icon: <Ic.Package /> },
          { to: "/purchases", label: "Mis Compras", icon: <Ic.Package /> },
          { to: "/favorites", label: "Favoritos", icon: <Ic.Heart /> },
          { to: "/tracking", label: "Seguimiento", icon: <Ic.Truck /> },
          { to: "/settings", label: "Configuración", icon: <Ic.Settings /> },
        ];

  return (
    <>
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}

      {/* Announcement bar */}
      <div className="announcement-bar">
        <div className="announcement-track">
          {[
            "Envío gratuito en pedidos +50.000 XAF",
            "Nuevas colecciones cada semana",
            "Devoluciones en 30 días",
            "Seguimiento en tiempo real",
            "Pago seguro — Ecobank · MTN · Orange Money",
            "Atención al cliente 24/7",
            "Envío gratuito en pedidos +50.000 XAF",
            "Nuevas colecciones cada semana",
            "Devoluciones en 30 días",
          ].map((t, i) => (
            <span key={i} className="announcement-item">
              <span className="announcement-sep" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="search-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="search-overlay-box">
            <form onSubmit={handleSearch} className="search-overlay-form">
              <Ic.Search />
              <input
                ref={searchRef}
                className="search-overlay-input"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Buscar productos, categorías, marcas…"
              />
              <button type="submit" className="search-overlay-btn">
                Buscar
              </button>
              <button
                type="button"
                className="search-overlay-close"
                onClick={() => setSearchOpen(false)}
              >
                <Ic.X />
              </button>
            </form>
            <div className="search-suggestions">
              <p className="search-suggestions-label">Populares</p>
              <div className="search-suggestions-tags">
                {[
                  "Vestido",
                  "Blazer",
                  "Bolso",
                  "Tacón",
                  "Reloj",
                  "Perfume",
                  "Bikini",
                  "Chaqueta",
                ].map((s) => (
                  <button
                    key={s}
                    className="search-sug-tag"
                    onClick={() => {
                      setSearchVal(s);
                      searchRef.current?.focus();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="header-container">
          <Link to="/" className="header-logo">
            <span className="brand-name">{storeName}</span>
            <span className="brand-tagline">{storeTagline}</span>
          </Link>

          <nav className={`header-nav${mobileOpen ? " mobile-open" : ""}`}>
            {navLinks.map((lnk) => (
              <Link
                key={lnk.to}
                to={lnk.to}
                onClick={() => setMobileOpen(false)}
                className={`nav-link${
                  location.pathname === lnk.to ? " active" : ""
                }${lnk.accent ? " nav-accent" : ""}`}
              >
                {lnk.icon && <span className="nl-icon">{lnk.icon}</span>}
                {lnk.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="action-icon"
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar"
            >
              <Ic.Search />
            </button>

            {user?.role === "admin" && (
              <Link to="/admin/dashboard" className="admin-pill">
                <Ic.Admin /> Admin
              </Link>
            )}

            <button
              className="action-icon"
              onClick={() => navigate("/favorites")}
              aria-label="Favoritos"
            >
              <Ic.Heart />
            </button>

            <button
              className="action-icon cart-btn"
              onClick={() => navigate("/cart")}
              aria-label="Carrito"
            >
              <Ic.Cart />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <div className="action-item" ref={userMenuRef}>
              {!user ? (
                <button
                  className="action-icon"
                  onClick={() => setLoginOpen(true)}
                  aria-label="Cuenta"
                >
                  <Ic.User />
                </button>
              ) : (
                <>
                  <button
                    className={`action-icon${userMenuOpen ? " active" : ""}`}
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    aria-label="Mi cuenta"
                  >
                    <Ic.User />
                  </button>
                  {userMenuOpen && (
                    <div className="user-dropdown">
                      <div className="udrop-head">
                        <p className="udrop-name">{user.name}</p>
                        <p className="udrop-email">{user.email}</p>
                        {user.role === "admin" && (
                          <span className="udrop-role">Administrador</span>
                        )}
                      </div>
                      {menuItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="udrop-link"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <span className="udrop-icon">{item.icon}</span>
                          {item.label}
                        </Link>
                      ))}
                      <button
                        className="udrop-logout"
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                          navigate("/");
                        }}
                      >
                        <Ic.Logout /> Cerrar sesión
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              {mobileOpen ? <Ic.X /> : <Ic.Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
