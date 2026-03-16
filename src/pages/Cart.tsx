import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  IcCart,
  IcTrash,
  IcPlus,
  IcMinus,
  IcArrowLeft,
  IcArrowRight,
  IcX,
} from "../components/Icons";
import "./UserPages.css";

const Cart: React.FC = () => {
  const { items, removeItem, updateQty, clearCart, totalItems, totalPrice } =
    useCart();
  const navigate = useNavigate();

  if (items.length === 0)
    return (
      <div className="upage">
        <div className="upage-inner">
          <div className="upage-header">
            <span className="upage-eyebrow">Mi cuenta</span>
            <h1 className="upage-title">Carrito de compras</h1>
          </div>
          <div className="upage-empty">
            <span className="upage-empty-icon">
              <IcCart size={52} strokeWidth={1.2} />
            </span>
            <p>Tu carrito está vacío</p>
            <button
              className="upage-btn-primary"
              onClick={() => navigate("/categories")}
              style={{ marginTop: "1rem" }}
            >
              Explorar productos
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="upage">
      <div className="upage-inner">
        <div className="upage-header">
          <span className="upage-eyebrow">Mi cuenta</span>
          <h1 className="upage-title">Carrito de compras</h1>
          <p className="upage-sub">
            {totalItems} artículo{totalItems !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-row">
                <div className="cart-img-wrap">
                  <img src={item.image} alt={item.name} className="cart-img" />
                </div>
                <div className="cart-info">
                  <p className="cart-item-cat">{item.category}</p>
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">{item.priceStr}</p>
                </div>
                <div className="cart-qty">
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                  >
                    <IcMinus size={13} strokeWidth={2} />
                  </button>
                  <span className="qty-val">{item.qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <IcPlus size={13} strokeWidth={2} />
                  </button>
                </div>
                <div className="cart-subtotal">
                  {(item.price * item.qty).toLocaleString()} XAF
                </div>
                <button
                  className="cart-remove"
                  onClick={() => removeItem(item.id)}
                  aria-label="Eliminar"
                >
                  <IcTrash size={16} strokeWidth={1.8} />
                </button>
              </div>
            ))}

            <div className="cart-actions">
              <button
                className="upage-btn-secondary sm"
                onClick={() => navigate("/categories")}
              >
                <IcArrowLeft size={14} strokeWidth={2} /> Seguir comprando
              </button>
              <button
                className="upage-btn-secondary sm danger"
                onClick={clearCart}
              >
                <IcX size={14} strokeWidth={2} /> Vaciar carrito
              </button>
            </div>
          </div>

          <div className="cart-summary">
            <h2 className="cart-summary-title">Resumen del pedido</h2>
            <div className="cart-summary-rows">
              {items.map((item) => (
                <div key={item.id} className="cart-summary-row">
                  <span>
                    {item.name} ×{item.qty}
                  </span>
                  <span>{(item.price * item.qty).toLocaleString()} XAF</span>
                </div>
              ))}
            </div>
            <div className="cart-summary-divider" />
            <div className="cart-summary-row total">
              <span>Total</span>
              <span>{Math.round(totalPrice).toLocaleString()} XAF</span>
            </div>
            <p className="cart-summary-note">Envío calculado al finalizar</p>
            <button
              className="upage-btn-primary full"
              onClick={() => navigate("/checkout")}
            >
              Finalizar compra <IcArrowRight size={14} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
