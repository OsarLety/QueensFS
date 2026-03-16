import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { useAuth } from "../hooks/useAuth";
import RecommendationsCarousel from "../components/RecommendationsCarousel";
import "./Home.css";

const ArrowRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const products = [
  {
    id: 1,
    name: "Reloj Minimalist Gold",
    category: "Edición Limitada",
    price: 58400,
    oldPrice: 78100,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600",
    badge: "Nuevo",
  },
  {
    id: 2,
    name: "Gafas de Sol Nero",
    category: "Accesorios",
    price: 84600,
    oldPrice: null,
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600",
    badge: null,
  },
  {
    id: 3,
    name: "Bolsa Travel Pro",
    category: "Equipaje",
    price: 130500,
    oldPrice: 163300,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600",
    badge: "-20%",
  },
  {
    id: 4,
    name: "Perfume Essence",
    category: "Fragancias",
    price: 49200,
    oldPrice: null,
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600",
    badge: null,
  },
];

const categories = [
  {
    name: "Relojes",
    count: "48 productos",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600",
    id: "relojes",
  },
  {
    name: "Accesorios",
    count: "124 productos",
    img: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=600",
    id: "accesorios",
  },
  {
    name: "Fragancias",
    count: "36 productos",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600",
    id: "fragancias",
  },
];

const trustItems = [
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    label: "Envío Express",
    sub: "En 24-48h",
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    label: "Pago 100% Seguro",
    sub: "Cifrado SSL",
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 .49-3.86" />
      </svg>
    ),
    label: "Devoluciones",
    sub: "Garantía 30 días",
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "Soporte 24/7",
    sub: "Siempre disponible",
  },
];

const ProductCard: React.FC<{ product: (typeof products)[0] }> = ({
  product,
}) => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const fav = isFavorite(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      priceStr: `${product.price.toLocaleString()} XAF`,
      image: product.img,
      category: product.category,
    });
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.img,
      category: product.category,
    });
  };

  return (
    <div
      style={{
        background: "var(--white)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "var(--shadow-lg)";
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "var(--shadow-sm)";
        (e.currentTarget as HTMLDivElement).style.transform = "";
      }}
      onClick={() => navigate("/categories")}
    >
      <div
        style={{ position: "relative", aspectRatio: "1", overflow: "hidden" }}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform =
              "scale(1.06)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "";
          }}
        />
        {product.badge && (
          <span
            style={{
              position: "absolute",
              top: "0.75rem",
              left: "0.75rem",
              background:
                product.badge === "Nuevo"
                  ? "var(--obsidian)"
                  : "var(--gold-dark)",
              color: "white",
              fontSize: "0.65rem",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "4px",
              letterSpacing: "0.06em",
            }}
          >
            {product.badge}
          </span>
        )}
        <button
          style={{
            position: "absolute",
            top: "0.75rem",
            right: "0.75rem",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: fav ? "#e53e3e" : "var(--gray-500)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform =
              "scale(1.15)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "";
          }}
          onClick={handleFav}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={fav ? "#e53e3e" : "none"}
            stroke={fav ? "#e53e3e" : "currentColor"}
            strokeWidth="1.8"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div style={{ padding: "1rem 1.125rem 1.25rem" }}>
        <div
          style={{
            fontSize: "0.68rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--gold-dark)",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          {product.category}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.05rem",
            fontWeight: 400,
            color: "var(--obsidian)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.01em",
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}
          >
            <span
              style={{
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "var(--obsidian)",
              }}
            >
              {product.price.toLocaleString()} XAF
            </span>
            {product.oldPrice && (
              <span
                style={{
                  fontSize: "0.82rem",
                  color: "var(--gray-400)",
                  textDecoration: "line-through",
                }}
              >
                {(product.oldPrice || 0).toLocaleString()} XAF
              </span>
            )}
          </div>
          <button
            style={{
              background: "var(--obsidian)",
              color: "white",
              border: "none",
              borderRadius: "var(--radius-md)",
              padding: "0.45rem 0.875rem",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "var(--gold-dark)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "var(--obsidian)";
            }}
            onClick={handleAdd}
          >
            Añadir
          </button>
        </div>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-container">
          <span className="hero-eyebrow">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Nueva Colección 2026
          </span>
          <h1 className="hero-title">
            Moda que Inspira
            <em>Define tu Esencia</em>
          </h1>
          <p className="hero-desc">
            Descubre prendas y accesorios de lujo cuidadosamente seleccionados
            para quienes valoran la excelencia en cada detalle.
          </p>
          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => navigate("/categories")}
            >
              Explorar Colección <ArrowRight />
            </button>
            <button
              className="btn-outline-white"
              onClick={() => navigate("/categories")}
            >
              Ver Novedades
            </button>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ── Trust ── */}
      <div className="trust-band">
        <div className="trust-inner">
          {trustItems.map((item, i) => (
            <React.Fragment key={i}>
              <div className="trust-item">
                <div className="trust-icon">{item.icon}</div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      color: "var(--obsidian)",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{ fontSize: "0.72rem", color: "var(--gray-500)" }}
                  >
                    {item.sub}
                  </div>
                </div>
              </div>
              {i < trustItems.length - 1 && <div className="trust-sep" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── Recomendaciones Personalizadas ── */}
      <div style={{ background: "var(--white)" }}>
        <RecommendationsCarousel />
      </div>

      {/* ── Featured Products ── */}
      <section className="section">
        <div className="section-container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Tendencias</span>
              <h2 className="section-title">Productos Destacados</h2>
            </div>
            <Link to="/categories" className="section-link">
              Ver todo <ArrowRight />
            </Link>
          </div>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section section-alt">
        <div className="section-container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Categorías</span>
              <h2 className="section-title">Explora por Colección</h2>
            </div>
            <Link to="/categories" className="section-link">
              Ver todo <ArrowRight />
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categoria/${cat.id}`}
                className="category-card"
              >
                <img src={cat.img} alt={cat.name} />
                <div className="category-card-overlay">
                  <div className="category-card-name">{cat.name}</div>
                  <div className="category-card-count">{cat.count}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-banner">
        <div
          className="section-container"
          style={{ position: "relative", zIndex: 1 }}
        >
          <h2 className="cta-title">
            ¿Listo para <em>Transformar</em> tu Estilo?
          </h2>
          <p className="cta-sub">
            Únete a más de 10,000 clientes satisfechos que ya disfrutan de moda
            exclusiva.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              className="btn-primary"
              onClick={() => navigate(user ? "/categories" : "/register")}
            >
              {user ? "Explorar Colección" : "Crear Cuenta Gratis"}{" "}
              <ArrowRight />
            </button>
            <button
              className="btn-outline-white"
              onClick={() => navigate(user ? "/categories" : "/login")}
            >
              {user ? "Ver Novedades" : "Ya tengo cuenta"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
