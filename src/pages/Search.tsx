import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import {
  IcSearch,
  IcFilter,
  IcGrid,
  IcList,
  IcX,
  IcHeart,
  IcHeartFill,
  IcCart,
  IcStar,
  IcStarFill,
  IcChevronDown,
  IcSliders,
  IcTag,
  IcCheck,
} from "../components/Icons";
import "./Search.css";

const ALL_PRODUCTS = [
  {
    id: 101,
    name: "Vestido Floral Estampado",
    price: 32800,
    category: "Ropa de Mujer",
    image:
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400&q=80",
    rating: 4.8,
    reviews: 312,
    badge: "Más Vendido",
    isNew: false,
    discount: 0,
  },
  {
    id: 102,
    name: "Blusa Elegante de Seda",
    price: 26200,
    category: "Ropa de Mujer",
    image:
      "https://images.unsplash.com/photo-1551803091-e20673f15770?w=400&q=80",
    rating: 4.5,
    reviews: 189,
    badge: null,
    isNew: true,
    discount: 15,
  },
  {
    id: 103,
    name: "Pantalón Palazzo",
    price: 29500,
    category: "Ropa de Mujer",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80",
    rating: 4.3,
    reviews: 97,
    badge: null,
    isNew: false,
    discount: 0,
  },
  {
    id: 201,
    name: "Blazer Casual Slim",
    price: 52000,
    category: "Ropa de Hombre",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=400&q=80",
    rating: 4.6,
    reviews: 204,
    badge: "Nuevo",
    isNew: true,
    discount: 0,
  },
  {
    id: 202,
    name: "Camisa Oxford Clásica",
    price: 22000,
    category: "Ropa de Hombre",
    image:
      "https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=400&q=80",
    rating: 4.4,
    reviews: 156,
    badge: null,
    isNew: false,
    discount: 20,
  },
  {
    id: 301,
    name: "Bolso Cuero Florencia",
    price: 89000,
    category: "Accesorios",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    rating: 4.9,
    reviews: 421,
    badge: "Premium",
    isNew: false,
    discount: 0,
  },
  {
    id: 302,
    name: "Gafas de Sol Nero",
    price: 45000,
    category: "Accesorios",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
    rating: 4.7,
    reviews: 88,
    badge: null,
    isNew: true,
    discount: 10,
  },
  {
    id: 303,
    name: "Reloj Minimalist Gold",
    price: 58000,
    category: "Accesorios",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    rating: 4.8,
    reviews: 267,
    badge: "Edición Limitada",
    isNew: false,
    discount: 0,
  },
  {
    id: 401,
    name: "Tacón Suede Paris",
    price: 67000,
    category: "Calzado",
    image:
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400&q=80",
    rating: 4.5,
    reviews: 143,
    badge: null,
    isNew: false,
    discount: 0,
  },
  {
    id: 402,
    name: "Sneaker Blanco Clean",
    price: 38000,
    category: "Calzado",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    rating: 4.6,
    reviews: 332,
    badge: "Más Vendido",
    isNew: false,
    discount: 25,
  },
  {
    id: 501,
    name: "Perfume Essence Noir",
    price: 49000,
    category: "Fragancias",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80",
    rating: 4.9,
    reviews: 198,
    badge: "Premium",
    isNew: false,
    discount: 0,
  },
  {
    id: 601,
    name: "Vestido Midi Plisado",
    price: 41000,
    category: "Ropa de Mujer",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&q=80",
    rating: 4.7,
    reviews: 274,
    badge: null,
    isNew: true,
    discount: 0,
  },
  {
    id: 602,
    name: "Conjunto Deportivo Mujer",
    price: 35000,
    category: "Ropa de Mujer",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80",
    rating: 4.4,
    reviews: 89,
    badge: null,
    isNew: false,
    discount: 15,
  },
  {
    id: 701,
    name: "Chaqueta Denim Premium",
    price: 62000,
    category: "Ropa de Hombre",
    image:
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&q=80",
    rating: 4.5,
    reviews: 122,
    badge: null,
    isNew: true,
    discount: 0,
  },
];

const CATEGORIES = [
  "Todos",
  "Ropa de Mujer",
  "Ropa de Hombre",
  "Accesorios",
  "Calzado",
  "Fragancias",
];
const SORT_OPTIONS = [
  { value: "relevance", label: "Relevancia" },
  { value: "price_asc", label: "Precio: menor a mayor" },
  { value: "price_desc", label: "Precio: mayor a menor" },
  { value: "rating", label: "Mejor valorados" },
  { value: "newest", label: "Más nuevos" },
];

const fmt = (p: number) => `${Math.round(p / 100).toLocaleString("es-GQ")} XAF`;

export default function Search() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addItem } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [inputVal, setInputVal] = useState(query);
  const [catFilter, setCatFilter] = useState("Todos");
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceMax, setPriceMax] = useState(200000);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(inputVal);
  };

  const filtered = ALL_PRODUCTS.filter((p) => {
    if (
      query &&
      !p.name.toLowerCase().includes(query.toLowerCase()) &&
      !p.category.toLowerCase().includes(query.toLowerCase())
    )
      return false;
    if (catFilter !== "Todos" && p.category !== catFilter) return false;
    if (p.price > priceMax) return false;
    if (onlyDiscount && p.discount === 0) return false;
    if (onlyNew && !p.isNew) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return 0;
  });

  const handleAddCart = (p: (typeof ALL_PRODUCTS)[0]) => {
    addItem({
      id: p.id,
      name: p.name,
      price: Math.round(p.price / 100),
      priceStr: fmt(p.price),
      image: p.image,
      category: p.category,
    });
    setAddedIds((prev) => [...prev, p.id]);
    showToast(`${p.name} añadido`);
    setTimeout(
      () => setAddedIds((prev) => prev.filter((x) => x !== p.id)),
      2000
    );
  };

  const isFav = (id: number) => favorites.some((f) => f.id === id);

  const clearFilters = () => {
    setCatFilter("Todos");
    setPriceMax(200000);
    setOnlyDiscount(false);
    setOnlyNew(false);
  };
  const hasFilters =
    catFilter !== "Todos" || priceMax < 200000 || onlyDiscount || onlyNew;

  return (
    <div className="srch-page">
      {/* ── Search Bar ── */}
      <div className="srch-bar-wrap">
        <form onSubmit={handleSearch} className="srch-bar-form">
          <IcSearch size={17} strokeWidth={1.8} />
          <input
            className="srch-bar-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Buscar productos, marcas, categorías…"
            autoFocus
          />
          {inputVal && (
            <button
              type="button"
              className="srch-clear"
              onClick={() => {
                setInputVal("");
                setQuery("");
              }}
            >
              <IcX size={14} />
            </button>
          )}
          <button type="submit" className="srch-submit">
            Buscar
          </button>
        </form>
      </div>

      {/* ── Category Pills ── */}
      <div className="srch-cats">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`srch-cat-pill${catFilter === c ? " active" : ""}`}
            onClick={() => setCatFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="srch-toolbar">
        <div className="srch-results-count">
          {query ? (
            <span>
              <strong>{filtered.length}</strong> resultados para "
              <em>{query}</em>"
            </span>
          ) : (
            <span>
              <strong>{filtered.length}</strong> productos
            </span>
          )}
          {hasFilters && (
            <button className="srch-clear-filters" onClick={clearFilters}>
              <IcX size={12} /> Limpiar filtros
            </button>
          )}
        </div>
        <div className="srch-toolbar-right">
          <div className="srch-sort">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="srch-sort-select"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <IcChevronDown size={14} />
          </div>
          <button
            className={`srch-filter-btn${filterOpen ? " active" : ""}`}
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <IcSliders size={16} /> Filtros{" "}
            {hasFilters && <span className="srch-filter-dot" />}
          </button>
          <div className="srch-view-btns">
            <button
              className={viewMode === "grid" ? "active" : ""}
              onClick={() => setViewMode("grid")}
            >
              <IcGrid size={16} />
            </button>
            <button
              className={viewMode === "list" ? "active" : ""}
              onClick={() => setViewMode("list")}
            >
              <IcList size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="srch-body">
        {/* ── Filter Panel ── */}
        {filterOpen && (
          <aside className="srch-filters">
            <div className="srch-filter-header">
              <span>Filtros</span>
              <button onClick={() => setFilterOpen(false)}>
                <IcX size={16} />
              </button>
            </div>

            <div className="srch-filter-group">
              <p className="srch-filter-label">Precio máximo</p>
              <input
                type="range"
                min={5000}
                max={200000}
                step={5000}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="srch-range"
              />
              <div className="srch-range-values">
                <span>0 XAF</span>
                <span>{fmt(priceMax)}</span>
              </div>
            </div>

            <div className="srch-filter-group">
              <p className="srch-filter-label">Mostrar solo</p>
              <label className="srch-checkbox">
                <input
                  type="checkbox"
                  checked={onlyDiscount}
                  onChange={(e) => setOnlyDiscount(e.target.checked)}
                />
                <span className="srch-checkbox-box">
                  {onlyDiscount && <IcCheck size={10} />}
                </span>
                Con descuento
              </label>
              <label className="srch-checkbox">
                <input
                  type="checkbox"
                  checked={onlyNew}
                  onChange={(e) => setOnlyNew(e.target.checked)}
                />
                <span className="srch-checkbox-box">
                  {onlyNew && <IcCheck size={10} />}
                </span>
                Nuevos
              </label>
            </div>

            <div className="srch-filter-group">
              <p className="srch-filter-label">Categoría</p>
              {CATEGORIES.map((c) => (
                <label key={c} className="srch-checkbox">
                  <input
                    type="radio"
                    name="cat"
                    checked={catFilter === c}
                    onChange={() => setCatFilter(c)}
                  />
                  <span className="srch-checkbox-box">
                    {catFilter === c && <IcCheck size={10} />}
                  </span>
                  {c}
                </label>
              ))}
            </div>

            {hasFilters && (
              <button className="srch-filter-clear-all" onClick={clearFilters}>
                Limpiar todos los filtros
              </button>
            )}
          </aside>
        )}

        {/* ── Results ── */}
        <div className="srch-results">
          {filtered.length === 0 ? (
            <div className="srch-empty">
              <IcSearch size={40} strokeWidth={1.2} />
              <h3>Sin resultados</h3>
              <p>Prueba con otros términos o ajusta los filtros</p>
              <button className="srch-btn-primary" onClick={clearFilters}>
                Ver todos los productos
              </button>
            </div>
          ) : (
            <div className={`srch-grid ${viewMode}`}>
              {filtered.map((p) => {
                const fav = isFav(p.id);
                const inCart = addedIds.indexOf(p.id) !== -1;
                const discPrice = p.discount
                  ? Math.round(p.price * (1 - p.discount / 100))
                  : p.price;
                return (
                  <div
                    key={p.id}
                    className={`srch-card ${viewMode}`}
                    onClick={() =>
                      navigate(
                        `/categoria/${p.category
                          .toLowerCase()
                          .replace(/ /g, "-")}`
                      )
                    }
                  >
                    <div className="srch-card-img">
                      <img src={p.image} alt={p.name} loading="lazy" />
                      {p.badge && (
                        <span
                          className={`srch-badge${
                            p.badge === "Premium" ||
                            p.badge === "Edición Limitada"
                              ? " gold"
                              : ""
                          }`}
                        >
                          {p.badge}
                        </span>
                      )}
                      {p.discount > 0 && (
                        <span className="srch-badge red">−{p.discount}%</span>
                      )}
                      {p.isNew && !p.badge && (
                        <span className="srch-badge dark">Nuevo</span>
                      )}
                      <button
                        className={`srch-fav-btn${fav ? " active" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite({
                            id: p.id,
                            name: p.name,
                            price: Math.round(p.price / 100),
                            image: p.image,
                            category: p.category,
                          });
                        }}
                      >
                        {fav ? (
                          <IcHeartFill size={14} />
                        ) : (
                          <IcHeart size={14} />
                        )}
                      </button>
                      <button
                        className={`srch-cart-quick${inCart ? " added" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddCart(p);
                        }}
                      >
                        {inCart ? <IcCheck size={14} /> : <IcCart size={14} />}
                      </button>
                    </div>
                    <div className="srch-card-info">
                      <p className="srch-card-cat">{p.category}</p>
                      <h3 className="srch-card-name">{p.name}</h3>
                      <div className="srch-card-rating">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <span
                            key={s}
                            className={
                              s <= Math.round(p.rating) ? "star filled" : "star"
                            }
                          >
                            {s <= Math.round(p.rating) ? (
                              <IcStarFill size={10} />
                            ) : (
                              <IcStar size={10} />
                            )}
                          </span>
                        ))}
                        <span className="srch-card-reviews">({p.reviews})</span>
                      </div>
                      <div className="srch-card-price">
                        <span className="srch-price-main">
                          {fmt(discPrice)}
                        </span>
                        {p.discount > 0 && (
                          <span className="srch-price-old">{fmt(p.price)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {toast && <div className="srch-toast">{toast}</div>}
    </div>
  );
}
