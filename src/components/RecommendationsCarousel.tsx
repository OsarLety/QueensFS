import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../hooks/useAuth";
import {
  getRecommendations,
  getRecommendationReason,
  RecommendableProduct,
  ProductSignal,
} from "../utils/recommendationEngine";
import "./RecommendationsCarousel.css";

// ── Helper: reemplaza .includes() ────────────────────────────────────────────
function numInArray(arr: number[], val: number): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) return true;
  }
  return false;
}

// ── Iconos SVG inline ─────────────────────────────────────────────────────────
const IcHeart: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill={filled ? "#c2185b" : "none"}
    stroke={filled ? "#c2185b" : "currentColor"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const IcCart: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IcChevronLeft: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const IcChevronRight: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const IcSparkle: React.FC = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
  </svg>
);

const IcCheck: React.FC = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ── Constantes ────────────────────────────────────────────────────────────────
const CARD_WIDTH = 220;
const GAP = 16;
const AUTO_INTERVAL = 3500;

// ── Componente ────────────────────────────────────────────────────────────────
const RecommendationsCarousel: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { items: cartItems, addItem } = useCart();

  // Inicializar con recomendaciones directamente (no esperar al useEffect)
  const [products, setProducts] = useState<RecommendableProduct[]>(function () {
    return getRecommendations([], [], 10);
  });
  const [current, setCurrent] = useState<number>(0);
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<number>(0);
  const [dragDelta, setDragDelta] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(4);

  const containerRef = useRef<HTMLDivElement>(null);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Re-calcular cuando cambian favoritos o carrito ────────────────────────
  useEffect(
    function () {
      const favSignals: ProductSignal[] = favorites.map(function (f) {
        return { id: f.id, category: f.category, price: f.price };
      });
      const cartSignals: ProductSignal[] = cartItems.map(function (c) {
        return { id: c.id, category: c.category, price: c.price };
      });
      const recs = getRecommendations(favSignals, cartSignals, 10);
      setProducts(recs);
      setCurrent(0);
    },
    [favorites.length, cartItems.length]
  );

  // ── Responsive ───────────────────────────────────────────────────────────
  useEffect(() => {
    const calc = function () {
      if (containerRef.current) {
        const w = containerRef.current.offsetWidth;
        const count = Math.floor((w + GAP) / (CARD_WIDTH + GAP));
        const clamped = count < 1 ? 1 : count > 5 ? 5 : count;
        setVisibleCount(clamped);
      }
    };
    calc();
    window.addEventListener("resize", calc);
    return function () {
      window.removeEventListener("resize", calc);
    };
  }, []);

  const currentRef = useRef<number>(0);
  const productsRef = useRef<RecommendableProduct[]>(products);

  // Mantener refs sincronizados
  useEffect(
    function () {
      currentRef.current = current;
    },
    [current]
  );
  useEffect(
    function () {
      productsRef.current = products;
    },
    [products]
  );

  const maxIndex =
    products.length > visibleCount ? products.length - visibleCount : 0;

  // ── Auto-slide ────────────────────────────────────────────────────────────
  useEffect(
    function () {
      if (autoRef.current) clearInterval(autoRef.current);

      autoRef.current = setInterval(function () {
        if (isPaused) return;
        const total = productsRef.current.length;
        if (total === 0) return;
        setCurrent(function (c) {
          const max = total > visibleCount ? total - visibleCount : 0;
          return c >= max ? 0 : c + 1;
        });
      }, AUTO_INTERVAL);

      return function () {
        if (autoRef.current) clearInterval(autoRef.current);
      };
    },
    [isPaused, visibleCount]
  );

  // ── Navegacion ────────────────────────────────────────────────────────────
  const goTo = function (idx: number) {
    const max =
      products.length > visibleCount ? products.length - visibleCount : 0;
    const clamped = idx < 0 ? 0 : idx > max ? max : idx;
    setCurrent(clamped);
  };

  // ── Drag / Swipe ──────────────────────────────────────────────────────────
  const onPointerDown = function (e: React.PointerEvent) {
    setIsDragging(true);
    setDragStart(e.clientX);
    setDragDelta(0);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = function (e: React.PointerEvent) {
    if (!isDragging) return;
    setDragDelta(e.clientX - dragStart);
  };
  const onPointerUp = function () {
    if (isDragging) {
      if (dragDelta < -50) goTo(current + 1);
      if (dragDelta > 50) goTo(current - 1);
    }
    setIsDragging(false);
    setDragDelta(0);
  };

  // ── Carrito ───────────────────────────────────────────────────────────────
  const handleAdd = function (e: React.MouseEvent, p: RecommendableProduct) {
    e.stopPropagation();
    addItem({
      id: p.id,
      name: p.name,
      price: p.price,
      priceStr: p.price.toLocaleString() + " XAF",
      image: p.image,
      category: p.category,
    });
    setAddedIds(function (prev) {
      return prev.concat([p.id]);
    });
    setTimeout(function () {
      setAddedIds(function (prev) {
        const next: number[] = [];
        for (let i = 0; i < prev.length; i++) {
          if (prev[i] !== p.id) next.push(prev[i]);
        }
        return next;
      });
    }, 1800);
  };

  const handleFav = function (e: React.MouseEvent, p: RecommendableProduct) {
    e.stopPropagation();
    toggleFavorite({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
      category: p.category,
    });
  };

  if (products.length === 0) {
    // Fallback: mostrar skeleton mientras carga
    return (
      <section className="rec-section">
        <div className="rec-header">
          <div className="rec-header-left">
            <span className="rec-eyebrow">
              <IcSparkle /> Tendencias
            </span>
            <h2 className="rec-title">Cargando recomendaciones...</h2>
          </div>
        </div>
      </section>
    );
  }

  const translateX =
    -(current * (CARD_WIDTH + GAP)) + (isDragging ? dragDelta : 0);

  const favSignalsForReason: ProductSignal[] = favorites.map(function (f) {
    return { id: f.id, category: f.category, price: f.price };
  });
  const cartSignalsForReason: ProductSignal[] = cartItems.map(function (c) {
    return { id: c.id, category: c.category, price: c.price };
  });

  return (
    <section
      className="rec-section"
      ref={containerRef}
      onMouseEnter={function () {
        setIsPaused(true);
      }}
      onMouseLeave={function () {
        setIsPaused(false);
      }}
    >
      {/* Header */}
      <div className="rec-header">
        <div className="rec-header-left">
          <span className="rec-eyebrow">
            <IcSparkle />
            {user ? "Seleccionado para ti" : "Tendencias"}
          </span>
          <h2 className="rec-title">
            {user ? "Recomendaciones Personalizadas" : "Lo mas destacado"}
          </h2>
        </div>
        <div className="rec-controls">
          <button
            className="rec-nav-btn"
            onClick={function () {
              goTo(current - 1);
            }}
            disabled={current === 0}
            aria-label="Anterior"
          >
            <IcChevronLeft />
          </button>
          <span className="rec-counter">
            {current + 1} / {maxIndex + 1}
          </span>
          <button
            className="rec-nav-btn"
            onClick={function () {
              goTo(current + 1);
            }}
            disabled={current >= maxIndex}
            aria-label="Siguiente"
          >
            <IcChevronRight />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="rec-viewport">
        <div
          className={"rec-track" + (isDragging ? " dragging" : "")}
          style={{ transform: "translateX(" + translateX + "px)" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {products.map(function (p) {
            const fav = isFavorite(p.id);
            const added = numInArray(addedIds, p.id);
            const reason = getRecommendationReason(
              p,
              favSignalsForReason,
              cartSignalsForReason
            );

            return (
              <div
                key={p.id}
                className="rec-card"
                style={{ width: CARD_WIDTH, minWidth: CARD_WIDTH }}
                onClick={function () {
                  navigate("/categories");
                }}
              >
                <div className="rec-card-img-wrap">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="rec-card-img"
                    draggable={false}
                  />
                  {p.badge && (
                    <span
                      className={
                        "rec-badge" +
                        (p.badge === "Premium" ? " premium" : "") +
                        (p.badge.charAt(0) === "-" ? " sale" : "")
                      }
                    >
                      {p.badge}
                    </span>
                  )}
                  <button
                    className={"rec-fav-btn" + (fav ? " active" : "")}
                    onClick={function (e) {
                      handleFav(e, p);
                    }}
                    aria-label="Favorito"
                  >
                    <IcHeart filled={fav} />
                  </button>
                </div>

                <div className="rec-card-body">
                  <span className="rec-reason">{reason}</span>
                  <span className="rec-cat">{p.category}</span>
                  <p className="rec-name">{p.name}</p>
                  <div className="rec-footer">
                    <span className="rec-price">
                      {p.price.toLocaleString()} XAF
                    </span>
                    <button
                      className={"rec-add-btn" + (added ? " added" : "")}
                      onClick={function (e) {
                        if (!added) handleAdd(e, p);
                      }}
                      disabled={added}
                      aria-label="Añadir al carrito"
                    >
                      {added ? <IcCheck /> : <IcCart />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="rec-fade-left"
          style={{ opacity: current > 0 ? 1 : 0 }}
        />
        <div
          className="rec-fade-right"
          style={{ opacity: current < maxIndex ? 1 : 0 }}
        />
      </div>

      {/* Dots */}
      <div className="rec-dots">
        {Array.from({ length: maxIndex + 1 }).map(function (_, i) {
          return (
            <button
              key={i}
              className={"rec-dot" + (i === current ? " active" : "")}
              onClick={function () {
                goTo(i);
              }}
              aria-label={"Pagina " + (i + 1)}
            />
          );
        })}
      </div>
    </section>
  );
};

export default RecommendationsCarousel;
