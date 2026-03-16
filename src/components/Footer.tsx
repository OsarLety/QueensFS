import React from "react";
import { Link } from "react-router-dom";
import { useGeneralConfig } from "../context/SiteConfigContext";
import "./Footer.css";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  // ← nombre y descripción DINÁMICOS desde el contexto global
  const { storeName, description } = useGeneralConfig();

  const socialLinks = [
    {
      label: "Instagram",
      href: "#",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      label: "TikTok",
      href: "#",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "#",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "Pinterest",
      href: "#",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.137-1.868 3.137-4.564 0-2.387-1.715-4.053-4.164-4.053-2.837 0-4.5 2.127-4.5 4.326 0 .856.33 1.775.741 2.277a.3.3 0 0 1 .069.286c-.076.315-.245 1-.278 1.139-.044.182-.145.221-.334.133-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Brand column */}
        <div>
          {/* ← nombre dinámico desde el contexto */}
          <span className="footer-brand-logo">{storeName}</span>
          {/* ← descripción dinámica desde el contexto */}
          <p className="footer-brand-text">{description}</p>
          <div className="footer-social">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="footer-social-link"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-col-title">Tienda</p>
          <ul className="footer-links">
            <li>
              <Link to="/categories">Colección</Link>
            </li>
            <li>
              <Link to="/trends">Tendencias</Link>
            </li>
            <li>
              <Link to="/categories">Novedades</Link>
            </li>
            <li>
              <Link to="/categories">Más Vendidos</Link>
            </li>
            <li>
              <Link to="/categories">Ofertas</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Ayuda</p>
          <ul className="footer-links">
            <li>
              <Link to="/contact">Contacto</Link>
            </li>
            <li>
              <Link to="/tracking">Rastrear Pedido</Link>
            </li>
            <li>
              <a href="#">Envíos y Entregas</a>
            </li>
            <li>
              <a href="#">Devoluciones</a>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Empresa</p>
          <ul className="footer-links">
            <li>
              <Link to="/about">Sobre Nosotros</Link>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Privacidad</a>
            </li>
            <li>
              <a href="#">Términos</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-trust">
        <div className="footer-trust-inner">
          {[
            {
              icon: (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              ),
              label: "Envío Gratis +50k XAF",
            },
            {
              icon: (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
              ),
              label: "Devolución 30 días",
            },
            {
              icon: (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              ),
              label: "Pago seguro",
            },
            {
              icon: (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              ),
              label: "Atención 24/7",
            },
          ].map((t, i) => (
            <div key={i} className="footer-trust-item">
              <span className="footer-trust-icon">{t.icon}</span>
              <span className="footer-trust-label">{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="footer-bottom">
          <p className="footer-bottom-text">
            © {year} {storeName}. Todos los derechos reservados.
          </p>
          <div className="footer-payment-icons">
            {["VISA", "Mastercard", "Ecobank", "MTN", "Orange"].map((p) => (
              <span key={p} className="payment-icon">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
