import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import { IcHeart, IcHeartFill, IcCart, IcCheck } from "../components/Icons";
import "./UserPages.css";

const Favorites: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, removeFavorite } = useFavorites();
  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<number[]>([]);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleAddToCart = (fav: (typeof favorites)[0]) => {
    addItem({
      id: fav.id,
      name: fav.name,
      price: fav.price,
      priceStr: `${fav.price.toFixed(2)}€`,
      image: fav.image,
      category: fav.category,
    });
    setAddedIds((prev) => [...prev, fav.id]);
    showToast(`${fav.name} añadido al carrito`);
    setTimeout(
      () => setAddedIds((prev) => prev.filter((x) => x !== fav.id)),
      2000
    );
  };

  const handleRemove = (id: number, name: string) => {
    removeFavorite(id);
    showToast(`${name} eliminado de favoritos`);
  };

  return (
    <div className="upage">
      <div className="upage-inner">
        <div className="upage-header">
          <span className="upage-eyebrow">Mi cuenta</span>
          <h1 className="upage-title">Mis Favoritos</h1>
          <p className="upage-sub">
            {favorites.length} artículo{favorites.length !== 1 ? "s" : ""}{" "}
            guardado{favorites.length !== 1 ? "s" : ""}
          </p>
        </div>

        {favorites.length > 0 ? (
          <div className="favorites-grid">
            {favorites.map((f) => {
              const inCart = addedIds.indexOf(f.id) !== -1;
              return (
                <div key={f.id} className="fav-card">
                  <div
                    className="fav-image-wrap"
                    onClick={() => navigate("/categories")}
                    style={{ cursor: "pointer" }}
                  >
                    <img src={f.image} alt={f.name} />
                    <button
                      className="fav-remove-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(f.id, f.name);
                      }}
                      title="Eliminar de favoritos"
                    >
                      <IcHeartFill size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="fav-info">
                    <span className="fav-category">{f.category}</span>
                    <h3 className="fav-name">{f.name}</h3>
                    <div className="fav-pricing">
                      <span className="fav-price">{f.price.toFixed(2)}€</span>
                    </div>
                    <button
                      className={`upage-btn-primary full fav-cart-btn${
                        inCart ? " added" : ""
                      }`}
                      onClick={() => !inCart && handleAddToCart(f)}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "0.5rem",
                        }}
                      >
                        {inCart ? (
                          <>
                            <IcCheck size={14} strokeWidth={2.5} /> Añadido
                          </>
                        ) : (
                          <>
                            <IcCart size={15} strokeWidth={1.8} /> Añadir al
                            carrito
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="upage-empty">
            <span className="upage-empty-icon">
              <IcHeart size={52} strokeWidth={1.2} />
            </span>
            <p>Tu lista de favoritos está vacía</p>
            <p
              style={{
                fontSize: "0.78rem",
                color: "#aaa",
                marginTop: "-1rem",
                marginBottom: "1.5rem",
              }}
            >
              Toca el ❤️ en cualquier producto para guardarlo aquí
            </p>
            <button
              className="upage-btn-primary"
              onClick={() => navigate("/categories")}
            >
              Explorar colección
            </button>
          </div>
        )}

        {toast && <div className="modal-toast">{toast}</div>}
      </div>
    </div>
  );
};

export default Favorites;
