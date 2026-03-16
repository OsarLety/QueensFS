import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IcWoman,
  IcMan,
  IcDress,
  IcShoe,
  IcBag,
  IcChild,
  IcLipstick,
  IcPerfume,
  IcHome,
  IcSearch,
  IcCheck,
  IcX,
  IcChevronRight,
} from "../components/Icons";
import "./Categories.css";

const CategoryIcon: React.FC<{ id: string; size?: number }> = ({
  id,
  size = 22,
}) => {
  const props = { size, strokeWidth: 1.5 };
  switch (id) {
    case "ropa-mujer":
      return <IcWoman {...props} />;
    case "ropa-hombre":
      return <IcMan {...props} />;
    case "vestidos":
      return <IcDress {...props} />;
    case "zapatos":
      return <IcShoe {...props} />;
    case "accesorios":
      return <IcBag {...props} />;
    case "ropa-ninos":
      return <IcChild {...props} />;
    case "belleza":
      return <IcLipstick {...props} />;
    case "perfumes":
      return <IcPerfume {...props} />;
    case "hogar":
      return <IcHome {...props} />;
    default:
      return <IcBag {...props} />;
  }
};

const categories = [
  {
    id: "ropa-mujer",
    name: "Ropa de Mujer",
    desc: "Vestidos, blusas, faldas y más",
    count: 7,
    tags: ["Vestidos", "Blusas", "Faldas"],
    grad: "linear-gradient(135deg,#fbcfe8,#f472b6,#db2777)",
    accent: "#db2777",
    light: "#fdf2f8",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600",
  },
  {
    id: "ropa-hombre",
    name: "Ropa de Hombre",
    desc: "Camisas, pantalones, chaquetas",
    count: 3,
    tags: ["Camisas", "Pantalones", "Trajes"],
    grad: "linear-gradient(135deg,#bfdbfe,#3b82f6,#1d4ed8)",
    accent: "#1d4ed8",
    light: "#eff6ff",
    img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=600",
  },
  {
    id: "vestidos",
    name: "Vestidos",
    desc: "Cortos, largos, fiesta y casuales",
    count: 5,
    tags: ["Fiesta", "Casual", "Playa"],
    grad: "linear-gradient(135deg,#ddd6fe,#a78bfa,#7c3aed)",
    accent: "#7c3aed",
    light: "#f5f3ff",
    img: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=600",
  },
  {
    id: "zapatos",
    name: "Zapatos & Calzado",
    desc: "Tacones, botas, deportivos",
    count: 5,
    tags: ["Tacones", "Botas", "Sandalias"],
    grad: "linear-gradient(135deg,#fde68a,#f59e0b,#d97706)",
    accent: "#b45309",
    light: "#fffbeb",
    img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600",
  },
  {
    id: "accesorios",
    name: "Accesorios",
    desc: "Bolsos, joyería, cinturones",
    count: 5,
    tags: ["Bolsos", "Joyería", "Gafas"],
    grad: "linear-gradient(135deg,#6ee7b7,#10b981,#047857)",
    accent: "#047857",
    light: "#ecfdf5",
    img: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=600",
  },
  {
    id: "ropa-ninos",
    name: "Ropa Infantil",
    desc: "Moda para niños y niñas",
    count: 4,
    tags: ["Niñas", "Niños", "Bebés"],
    grad: "linear-gradient(135deg,#fed7aa,#fb923c,#ea580c)",
    accent: "#c2410c",
    light: "#fff7ed",
    img: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600",
  },
  {
    id: "belleza",
    name: "Belleza & Salud",
    desc: "Maquillaje, skincare, cabello",
    count: 4,
    tags: ["Maquillaje", "Skincare", "Cabello"],
    grad: "linear-gradient(135deg,#fecaca,#f87171,#dc2626)",
    accent: "#b91c1c",
    light: "#fff1f2",
    img: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=600",
  },
  {
    id: "perfumes",
    name: "Perfumes",
    desc: "Fragancias para él y ella",
    count: 3,
    tags: ["Mujer", "Hombre", "Unisex"],
    grad: "linear-gradient(135deg,#f5d0fe,#d946ef,#a21caf)",
    accent: "#86198f",
    light: "#fdf4ff",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600",
  },
  {
    id: "hogar",
    name: "Hogar & Cocina",
    desc: "Decoración, cocina, textiles",
    count: 5,
    tags: ["Cocina", "Decoración", "Textiles"],
    grad: "linear-gradient(135deg,#a5f3fc,#06b6d4,#0e7490)",
    accent: "#0e7490",
    light: "#ecfeff",
    img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=600",
  },
];

const tallas = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
];
const colores = [
  { name: "Negro", hex: "#111" },
  { name: "Blanco", hex: "#f5f5f5" },
  { name: "Rojo", hex: "#ef4444" },
  { name: "Azul", hex: "#3b82f6" },
  { name: "Verde", hex: "#22c55e" },
  { name: "Rosa", hex: "#ec4899" },
  { name: "Beige", hex: "#d4b896" },
  { name: "Morado", hex: "#a855f7" },
];

const Categories: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [talla, setTalla] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.desc.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="cat-page">
      {/* Hero */}
      <div className="cat-hero">
        <div className="cat-hero-inner">
          <span className="cat-eyebrow">
            <IcSparkle size={12} />
            Fashion Star — Colecciones
          </span>
          <h1 className="cat-hero-title">Explora Nuestras Colecciones</h1>
          <p className="cat-hero-sub">
            {categories.reduce((s, c) => s + c.count, 0)}+ productos ·{" "}
            {categories.length} categorías exclusivas
          </p>
          <div className="cat-search-wrap">
            <IcSearch size={18} />
            <input
              className="cat-search"
              placeholder="Buscar colección, tipo de ropa…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="cat-layout">
        {/* Sidebar */}
        <aside className="cat-sidebar">
          <div className="cat-sidebar-section">
            <h3 className="cat-sidebar-title">Tallas</h3>
            <div className="tallas-grid">
              {tallas.map((t) => (
                <button
                  key={t}
                  className={`talla-btn${talla === t ? " active" : ""}`}
                  onClick={() => setTalla(talla === t ? null : t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="cat-sidebar-section">
            <h3 className="cat-sidebar-title">Colores</h3>
            <div className="colores-list">
              {colores.map((c) => (
                <button
                  key={c.name}
                  className={`color-row${color === c.name ? " active" : ""}`}
                  onClick={() => setColor(color === c.name ? null : c.name)}
                >
                  <span className="color-dot" style={{ background: c.hex }} />
                  <span>{c.name}</span>
                  {color === c.name && (
                    <span className="color-check">
                      <IcCheck size={12} strokeWidth={2.5} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          {(talla || color) && (
            <button
              className="cat-clear"
              onClick={() => {
                setTalla(null);
                setColor(null);
              }}
            >
              <IcX size={13} strokeWidth={2} /> Limpiar filtros
            </button>
          )}
        </aside>

        {/* Grid */}
        <main className="cat-main">
          {(talla || color) && (
            <div className="cat-chips">
              {talla && (
                <span className="cat-chip">
                  Talla: {talla}
                  <button onClick={() => setTalla(null)}>
                    <IcX size={11} strokeWidth={2.2} />
                  </button>
                </span>
              )}
              {color && (
                <span className="cat-chip">
                  Color: {color}
                  <button onClick={() => setColor(null)}>
                    <IcX size={11} strokeWidth={2.2} />
                  </button>
                </span>
              )}
            </div>
          )}
          <p className="cat-count">{filtered.length} colecciones encontradas</p>
          {filtered.length === 0 ? (
            <div className="cat-empty">
              <IcSearch size={48} strokeWidth={1} />
              <p>
                Sin resultados para "<strong>{search}</strong>"
              </p>
            </div>
          ) : (
            <div className="cat-grid">
              {filtered.map((cat) => (
                <div
                  key={cat.id}
                  className="cat-card"
                  onClick={() => navigate(`/categoria/${cat.id}`)}
                >
                  <div className="cat-card-img-wrap">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="cat-card-img"
                      loading="lazy"
                    />
                    <div
                      className="cat-card-overlay"
                      style={{ background: cat.grad.replace(")", ",0.55)") }}
                    />
                    <div className="cat-card-top">
                      <span
                        className="cat-card-icon-badge"
                        style={{ color: "white" }}
                      >
                        <CategoryIcon id={cat.id} size={20} />
                      </span>
                      <span className="cat-card-badge">
                        {cat.count} productos
                      </span>
                    </div>
                    <div className="cat-card-bottom">
                      <h3 className="cat-card-title">{cat.name}</h3>
                      <p className="cat-card-desc-overlay">{cat.desc}</p>
                    </div>
                  </div>
                  <div
                    className="cat-card-body"
                    style={{ borderTop: `3px solid ${cat.accent}` }}
                  >
                    <div className="cat-card-tags">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="cat-tag"
                          style={{
                            background: cat.light,
                            color: cat.accent,
                            border: `1px solid ${cat.accent}22`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      className="cat-card-btn"
                      style={{ background: cat.grad }}
                    >
                      Explorar colección
                      <IcChevronRight size={14} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Local sparkle icon for eyebrow
const IcSparkle: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z" />
  </svg>
);

export default Categories;
