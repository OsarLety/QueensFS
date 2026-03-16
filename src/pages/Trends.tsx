import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import {
  IcTrendingUp,
  IcFlash,
  IcHeart,
  IcHeartFill,
  IcCart,
  IcCheck,
  IcStar,
  IcStarFill,
  IcArrowRight,
  IcTag,
  IcPercent,
} from "../components/Icons";
import "./Trends.css";

const TRENDS = [
  {
    id: "minimal-chic",
    label: "Minimal Chic",
    tag: "#MinimalChic",
    isNew: true,
    daysLeft: 3,
    desc: "Líneas limpias, paleta neutra, elegancia sin esfuerzo.",
    color: "#f0ede8",
    products: [
      {
        id: 201,
        name: "Blazer Minimal Crema",
        price: 52000,
        img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=300&q=80",
      },
      {
        id: 202,
        name: "Pantalón Fluido Beige",
        price: 29500,
        img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&q=80",
      },
      {
        id: 203,
        name: "Camisa Oversize Blanca",
        price: 22000,
        img: "https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=300&q=80",
      },
    ],
  },
  {
    id: "gold-accent",
    label: "Acabado Dorado",
    tag: "#GoldAccent",
    isNew: true,
    daysLeft: 7,
    desc: "Detalles áureos que transforman cada look en una declaración.",
    color: "#fdf6e3",
    products: [
      {
        id: 301,
        name: "Reloj Gold Minimal",
        price: 58000,
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80",
      },
      {
        id: 302,
        name: "Pendientes Aro Dorado",
        price: 18000,
        img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=300&q=80",
      },
      {
        id: 303,
        name: "Bolso Cadena Dorada",
        price: 89000,
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80",
      },
    ],
  },
  {
    id: "azul-primaveral",
    label: "Azul Primaveral",
    tag: "#AzulPrimaveral",
    isNew: false,
    daysLeft: 14,
    desc: "Todos los tonos del azul: del cielo al marino, frescos y sofisticados.",
    color: "#eff6ff",
    products: [
      {
        id: 401,
        name: "Vestido Midi Azul",
        price: 41000,
        img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=300&q=80",
      },
      {
        id: 402,
        name: "Blusa Satén Celeste",
        price: 26200,
        img: "https://images.unsplash.com/photo-1551803091-e20673f15770?w=300&q=80",
      },
      {
        id: 403,
        name: "Conjunto Azul Klein",
        price: 64000,
        img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300&q=80",
      },
    ],
  },
];

const FLASH_SALES = [
  {
    id: 101,
    name: "Vestido Floral",
    originalPrice: 45000,
    salePrice: 28000,
    img: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=280&q=80",
    endsIn: "02:14:33",
    sold: 67,
  },
  {
    id: 201,
    name: "Bolso Cuero",
    originalPrice: 89000,
    salePrice: 52000,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=280&q=80",
    endsIn: "02:14:33",
    sold: 89,
  },
  {
    id: 301,
    name: "Gafas Nero",
    originalPrice: 45000,
    salePrice: 31000,
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=280&q=80",
    endsIn: "02:14:33",
    sold: 43,
  },
  {
    id: 401,
    name: "Tacón Paris",
    originalPrice: 67000,
    salePrice: 44000,
    img: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=280&q=80",
    endsIn: "02:14:33",
    sold: 78,
  },
];

const HOT_TAGS = [
  "#Minimalista",
  "#VeranoGQ",
  "#LuxuryBasics",
  "#CasualChic",
  "#OficinaElegante",
  "#NocheFashion",
  "#EstiloBohemio",
  "#ModaÁfrica",
];

const fmt = (p: number) => `${Math.round(p / 100).toLocaleString("es-GQ")} XAF`;

export default function Trends() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const [activeTab, setActiveTab] = useState<"popular" | "tienda">("popular");
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const handleAdd = (p: {
    id: number;
    name: string;
    price: number;
    img: string;
    category?: string;
  }) => {
    addItem({
      id: p.id,
      name: p.name,
      price: Math.round(p.price / 100),
      priceStr: fmt(p.price),
      image: p.img,
      category: p.category || "Tendencias",
    });
    setAddedIds((prev) => [...prev, p.id]);
    showToast(`${p.name} añadido al carrito`);
    setTimeout(
      () => setAddedIds((prev) => prev.filter((x) => x !== p.id)),
      2000
    );
  };

  const isFav = (id: number) => favorites.some((f) => f.id === id);

  return (
    <div className="trnd-page">
      {/* ── Hero Banner: Flash Sale ── */}
      <div className="trnd-flash-hero">
        <div className="trnd-flash-header">
          <div className="trnd-flash-title-row">
            <IcFlash size={18} strokeWidth={1.6} />
            <span className="trnd-flash-title">Flash Sale</span>
            <span className="trnd-flash-badge">EN VIVO</span>
          </div>
          <div className="trnd-flash-timer">
            <IcTag size={14} /> Termina en: <strong>02:14:33</strong>
          </div>
        </div>
        <div className="trnd-flash-grid">
          {FLASH_SALES.map((p) => {
            const disc = Math.round((1 - p.salePrice / p.originalPrice) * 100);
            const inCart = addedIds.indexOf(p.id) !== -1;
            return (
              <div key={p.id} className="trnd-flash-card">
                <div className="trnd-flash-img-wrap">
                  <img src={p.img} alt={p.name} />
                  <span className="trnd-flash-disc">−{disc}%</span>
                  <div className="trnd-flash-sold-bar">
                    <div
                      className="trnd-flash-sold-fill"
                      style={{ width: `${p.sold}%` }}
                    />
                  </div>
                  <p className="trnd-flash-sold-label">{p.sold}% vendido</p>
                </div>
                <div className="trnd-flash-info">
                  <p className="trnd-flash-name">{p.name}</p>
                  <div className="trnd-flash-prices">
                    <span className="trnd-flash-sale">{fmt(p.salePrice)}</span>
                    <span className="trnd-flash-orig">
                      {fmt(p.originalPrice)}
                    </span>
                  </div>
                  <button
                    className={`trnd-flash-add${inCart ? " added" : ""}`}
                    onClick={() =>
                      !inCart &&
                      handleAdd({
                        id: p.id,
                        name: p.name,
                        price: p.salePrice,
                        img: p.img,
                      })
                    }
                  >
                    {inCart ? <IcCheck size={13} /> : <IcCart size={13} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Hot Tags ── */}
      <div className="trnd-tags-row">
        {HOT_TAGS.map((tag) => (
          <button
            key={tag}
            className="trnd-tag"
            onClick={() => navigate("/search?q=" + tag.replace("#", ""))}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div className="trnd-main">
        <div className="trnd-tabs">
          <button
            className={`trnd-tab${activeTab === "popular" ? " active" : ""}`}
            onClick={() => setActiveTab("popular")}
          >
            Tendencias Populares
          </button>
          <button
            className={`trnd-tab${activeTab === "tienda" ? " active" : ""}`}
            onClick={() => setActiveTab("tienda")}
          >
            Tienda de Tendencias
          </button>
        </div>

        {activeTab === "popular" && (
          <div className="trnd-popular">
            {TRENDS.map((trend) => (
              <div
                key={trend.id}
                className="trnd-card"
                style={{ background: trend.color }}
              >
                <div className="trnd-card-header">
                  <div>
                    <div className="trnd-card-label-row">
                      <span className="trnd-card-tag">{trend.tag}</span>
                      {trend.isNew && (
                        <span className="trnd-new-badge">Nuevo</span>
                      )}
                      {trend.daysLeft <= 7 && (
                        <span className="trnd-days-badge">
                          <IcClock size={10} /> en {trend.daysLeft} días
                        </span>
                      )}
                    </div>
                    <h3 className="trnd-card-title">{trend.label}</h3>
                    <p className="trnd-card-desc">{trend.desc}</p>
                  </div>
                  <button
                    className="trnd-see-all"
                    onClick={() => navigate("/categories")}
                  >
                    Ver todo <IcArrowRight size={13} />
                  </button>
                </div>
                <div className="trnd-card-products">
                  {trend.products.map((p) => {
                    const inCart = addedIds.indexOf(p.id) !== -1;
                    const fav = isFav(p.id);
                    return (
                      <div key={p.id} className="trnd-prod-card">
                        <div className="trnd-prod-img">
                          <img src={p.img} alt={p.name} />
                          <button
                            className={`trnd-prod-fav${fav ? " active" : ""}`}
                            onClick={() =>
                              toggleFavorite({
                                id: p.id,
                                name: p.name,
                                price: Math.round(p.price / 100),
                                image: p.img,
                                category: "Tendencias",
                              })
                            }
                          >
                            {fav ? (
                              <IcHeartFill size={12} />
                            ) : (
                              <IcHeart size={12} />
                            )}
                          </button>
                        </div>
                        <p className="trnd-prod-price">{fmt(p.price)}</p>
                        <p className="trnd-prod-name">{p.name}</p>
                        <button
                          className={`trnd-prod-add${inCart ? " added" : ""}`}
                          onClick={() => !inCart && handleAdd(p)}
                        >
                          {inCart ? (
                            <IcCheck size={12} />
                          ) : (
                            <IcCart size={12} />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "tienda" && (
          <div className="trnd-tienda">
            {[
              {
                name: "Estilo Minimal",
                style: "Líneas limpias y neutros",
                img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=120&q=80",
                products: 24,
              },
              {
                name: "Bohemio Chic",
                style: "Estampados y texturas",
                img: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=120&q=80",
                products: 18,
              },
              {
                name: "Urban Sport",
                style: "Comfort y funcionalidad",
                img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=120&q=80",
                products: 31,
              },
              {
                name: "Elegancia GQ",
                style: "Lujo discreto y refinado",
                img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=120&q=80",
                products: 15,
              },
            ].map((store, i) => (
              <div
                key={i}
                className="trnd-store-card"
                onClick={() => navigate("/categories")}
              >
                <div className="trnd-store-avatar">
                  <img src={store.img} alt={store.name} />
                </div>
                <div className="trnd-store-info">
                  <h4 className="trnd-store-name">{store.name}</h4>
                  <p className="trnd-store-style">{store.style}</p>
                  <p className="trnd-store-count">{store.products} productos</p>
                </div>
                <button className="trnd-store-follow">
                  Explorar <IcArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && <div className="trnd-toast">{toast}</div>}
    </div>
  );
}

// Missing import fix
const IcClock: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
