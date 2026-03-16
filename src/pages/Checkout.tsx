import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";
import {
  IcCreditCard,
  IcBank,
  IcLock,
  IcCheck,
  IcArrowLeft,
  IcMobilePay,
  IcTransfer,
  IcMoneyGram,
  IcAlert,
  IcWhatsapp,
} from "../components/Icons";

// Inline payment method icons (outline SVG)
const PayIcon = {
  mobpay: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M9 7h6M9 11h6" />
      <circle cx="12" cy="16" r="1" />
    </svg>
  ),
  card: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  ),
  transfer: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
      <path d="M12 8l4 4-4 4" />
      <path d="M8 12h8" />
    </svg>
  ),
  western: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8v8" />
    </svg>
  ),
  moneygram: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9.5A3 3 0 1 0 12 15v-3h2.5" />
      <path d="M12 12h2.5" />
    </svg>
  ),
  cash: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
};

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, totalPrice: total, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
    country: "Guinea Ecuatorial",
    payment: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [orderId] = useState(
    () => "ORD-" + Math.floor(10000 + Math.random() * 90000)
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Nombre requerido";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      e.email = "Email inválido";
    if (!form.phone.trim()) e.phone = "Teléfono requerido";
    if (!form.address.trim()) e.address = "Dirección requerida";
    if (!form.city.trim()) e.city = "Ciudad requerida";
    if (!form.postal.trim()) e.postal = "Código postal requerido";
    if (form.payment === "card") {
      if (form.cardNumber.replace(/\s/g, "").length < 16)
        e.cardNumber = "Número de tarjeta inválido";
      if (!form.cardExpiry.match(/^\d{2}\/\d{2}$/))
        e.cardExpiry = "Formato MM/AA";
      if (form.cardCvv.length < 3) e.cardCvv = "CVV inválido";
    }
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    const order = {
      id: orderId,
      date: new Date().toISOString(),
      items,
      total,
      shipping: {
        name: form.name,
        address: form.address,
        city: form.city,
        postal: form.postal,
        country: form.country,
      },
      status: "Procesando",
    };
    const existing = JSON.parse(
      localStorage.getItem("fashionstar_orders") || "[]"
    );
    localStorage.setItem(
      "fashionstar_orders",
      JSON.stringify([order, ...existing])
    );
    clearCart();
    setLoading(false);
    setConfirmed(true);
  };

  const formatCard = (val: string) =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ")
      .trim();

  const formatExpiry = (val: string) => {
    const d = val.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  if (items.length === 0 && !confirmed) {
    return (
      <div className="checkout-empty">
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ccc"
          strokeWidth="1.2"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <h2>Tu carrito está vacío</h2>
        <p>Añade productos antes de finalizar la compra</p>
        <button
          className="co-btn-primary"
          onClick={() => navigate("/categories")}
        >
          Explorar Colección
        </button>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="checkout-confirmed">
        <div className="confirmed-icon">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
          ></svg>
        </div>
        <h1>¡Pedido confirmado!</h1>
        <p className="confirmed-id">
          Número de pedido: <strong>{orderId}</strong>
        </p>
        <p className="confirmed-msg">
          Hemos recibido tu pedido correctamente.
          <br />
          Tiempo de entrega estimado: <strong>3–5 días hábiles</strong>.
        </p>
        <div className="confirmed-actions">
          <button
            className="co-btn-primary"
            onClick={() => navigate("/orders")}
          >
            Ver mis pedidos
          </button>
          <button className="co-btn-outline" onClick={() => navigate("/")}>
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  const shipping = total > 100 ? 0 : 9.99;
  const grandTotal = total + shipping;

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button className="co-back-btn" onClick={() => navigate("/cart")}>
          <IcArrowLeft size={14} strokeWidth={1.8} /> Volver al carrito
        </button>
        <h1>Finalizar Compra</h1>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <section className="co-section">
            <h2 className="co-section-title">
              <span className="co-step">1</span> Datos personales
            </h2>
            <div className="co-grid-2">
              <div className="co-field">
                <label>Nombre completo *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="María García"
                  className={errors.name ? "error" : ""}
                />
                {errors.name && <span className="co-error">{errors.name}</span>}
              </div>
              <div className="co-field">
                <label>Email *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="maria@email.com"
                  className={errors.email ? "error" : ""}
                />
                {errors.email && (
                  <span className="co-error">{errors.email}</span>
                )}
              </div>
            </div>
            <div className="co-field">
              <label>Teléfono *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+240 222 000 000"
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="co-error">{errors.phone}</span>}
            </div>
          </section>

          <section className="co-section">
            <h2 className="co-section-title">
              <span className="co-step">2</span> Dirección de entrega
            </h2>
            <div className="co-field">
              <label>Dirección *</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Calle Principal, 12"
                className={errors.address ? "error" : ""}
              />
              {errors.address && (
                <span className="co-error">{errors.address}</span>
              )}
            </div>
            <div className="co-grid-3">
              <div className="co-field">
                <label>Ciudad *</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Malabo"
                  className={errors.city ? "error" : ""}
                />
                {errors.city && <span className="co-error">{errors.city}</span>}
              </div>
              <div className="co-field">
                <label>Código postal *</label>
                <input
                  name="postal"
                  value={form.postal}
                  onChange={handleChange}
                  placeholder="00000"
                  className={errors.postal ? "error" : ""}
                />
                {errors.postal && (
                  <span className="co-error">{errors.postal}</span>
                )}
              </div>
              <div className="co-field">
                <label>País</label>
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                >
                  <option>Guinea Ecuatorial</option>
                  <option>España</option>
                  <option>Camerún</option>
                  <option>Nigeria</option>
                  <option>Francia</option>
                  <option>Otro</option>
                </select>
              </div>
            </div>
          </section>

          <section className="co-section">
            <h2 className="co-section-title">
              <span className="co-step">3</span> Método de pago
            </h2>
            <div className="co-payment-methods">
              {[
                {
                  value: "mobpay",
                  label: "MOBPAY",
                  sub: "App de pagos Guinea Ecuatorial",
                },
                {
                  value: "card",
                  label: "Tarjeta Visa / Mastercard",
                  sub: "Débito o crédito",
                },
                {
                  value: "transfer",
                  label: "Transferencia bancaria",
                  sub: "BGFI · CCEI · Ecobank · BANGE",
                },
                {
                  value: "western",
                  label: "Western Union",
                  sub: "Recogida en oficinas GE",
                },
                {
                  value: "moneygram",
                  label: "MoneyGram",
                  sub: "Hotel Impala · Malabo",
                },
                {
                  value: "cash",
                  label: "Efectivo (FCFA / XAF)",
                  sub: "Entrega contra reembolso",
                },
              ].map((m) => (
                <label
                  key={m.value}
                  className={
                    "co-payment-option" +
                    (form.payment === m.value ? " selected" : "")
                  }
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.value}
                    checked={form.payment === m.value}
                    onChange={handleChange}
                  />
                  <span className="co-payment-icon">
                    {PayIcon[m.value as keyof typeof PayIcon]}
                  </span>
                  <span className="co-payment-label">
                    <span>{m.label}</span>
                    <span className="co-payment-sub">{m.sub}</span>
                  </span>
                </label>
              ))}
            </div>

            {form.payment === "mobpay" && (
              <div className="co-mobile-info mtn">
                <p className="co-mobile-title">
                  <IcMobilePay size={16} strokeWidth={1.6} /> Cómo pagar con
                  MOBPAY
                </p>
                <ol>
                  <li>
                    Descarga la app <strong>MOBPAY</strong> en tu móvil
                  </li>
                  <li>Inicia sesión con tu número de teléfono</li>
                  <li>
                    Selecciona <strong>"Pagar servicio"</strong>
                  </li>
                  <li>
                    Introduce el código de comercio: <strong>FSTAR-2026</strong>
                  </li>
                  <li>Confirma el importe y acepta el pago</li>
                  <li>Guarda el recibo de confirmación</li>
                </ol>
              </div>
            )}
            {form.payment === "card" && (
              <div className="co-card-fields">
                <div className="co-field">
                  <label>Número de tarjeta *</label>
                  <input
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        cardNumber: formatCard(e.target.value),
                      }))
                    }
                    placeholder="1234 5678 9012 3456"
                    className={errors.cardNumber ? "error" : ""}
                    maxLength={19}
                  />
                  {errors.cardNumber && (
                    <span className="co-error">{errors.cardNumber}</span>
                  )}
                </div>
                <div className="co-grid-2">
                  <div className="co-field">
                    <label>Fecha expiración *</label>
                    <input
                      name="cardExpiry"
                      value={form.cardExpiry}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          cardExpiry: formatExpiry(e.target.value),
                        }))
                      }
                      placeholder="MM/AA"
                      className={errors.cardExpiry ? "error" : ""}
                      maxLength={5}
                    />
                    {errors.cardExpiry && (
                      <span className="co-error">{errors.cardExpiry}</span>
                    )}
                  </div>
                  <div className="co-field">
                    <label>CVV *</label>
                    <input
                      name="cardCvv"
                      value={form.cardCvv}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          cardCvv: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 4),
                        }))
                      }
                      placeholder="123"
                      className={errors.cardCvv ? "error" : ""}
                      maxLength={4}
                    />
                    {errors.cardCvv && (
                      <span className="co-error">{errors.cardCvv}</span>
                    )}
                  </div>
                </div>
              </div>
            )}
            {form.payment === "transfer" && (
              <div className="co-transfer-info">
                <p>
                  <strong>Banco:</strong> BGFI Bank GE / CCEI Bank / Ecobank /
                  BANGE
                </p>
                <p>
                  <strong>Titular:</strong> Fashion Star GE SARL
                </p>
                <p>
                  <strong>Nº de cuenta:</strong> 00000 00000 00000000000 00
                </p>
                <p>
                  <strong>Concepto:</strong> {orderId}
                </p>
                <p className="co-transfer-note">
                  <IcAlert size={14} strokeWidth={1.6} />
                  <span>
                    Envía el comprobante por WhatsApp para confirmar tu pedido.
                  </span>
                </p>
              </div>
            )}
            {form.payment === "western" && (
              <div className="co-mobile-info gimac">
                <p className="co-mobile-title">
                  <IcTransfer size={15} strokeWidth={1.6} />
                  <span>Cómo pagar con Western Union</span>
                </p>
                <ol>
                  <li>Visita una oficina Western Union en Malabo o Bata</li>
                  <li>
                    Indica que quieres hacer un <strong>pago a comercio</strong>
                  </li>
                  <li>
                    Referencia: <strong>Fashion Star — {orderId}</strong>
                  </li>
                  <li>
                    Guarda el recibo con el <strong>MTCN</strong>
                  </li>
                  <li>
                    Envíanos el MTCN por WhatsApp:{" "}
                    <strong>+240 555 000 000</strong>
                  </li>
                </ol>
              </div>
            )}
            {form.payment === "moneygram" && (
              <div className="co-mobile-info orange">
                <p className="co-mobile-title">
                  <IcMoneyGram size={15} strokeWidth={1.6} />
                  <span>Cómo pagar con MoneyGram</span>
                </p>
                <ol>
                  <li>
                    Dirígete al <strong>Hotel Impala</strong>, C/ Enrique Nvo,
                    Nº40, Malabo
                  </li>
                  <li>
                    Tel: <strong>+240 222 087 675</strong>
                  </li>
                  <li>
                    Indica que quieres pagar con referencia:{" "}
                    <strong>{orderId}</strong>
                  </li>
                  <li>Guarda el número de confirmación de la transacción</li>
                  <li>Envíanoslo por WhatsApp para activar tu pedido</li>
                </ol>
              </div>
            )}
            {form.payment === "cash" && (
              <div className="co-transfer-info">
                <p>
                  Pagarás en efectivo al recibir tu pedido en Malabo o Bata.
                </p>
                <p>
                  <strong>Moneda:</strong> Franco CFA (FCFA / XAF)
                </p>
                <p>
                  <strong>Límite BEAC:</strong> máximo{" "}
                  <strong>1.000.000 FCFA</strong> en efectivo
                </p>
                <p className="co-transfer-note">
                  Un agente te contactará por WhatsApp para coordinar la
                  entrega.
                </p>
              </div>
            )}
          </section>

          <button type="submit" className="co-submit-btn" disabled={loading}>
            {loading ? (
              <span className="co-loading">
                <span className="co-spinner" /> Procesando pago...
              </span>
            ) : (
              `Confirmar pedido — ${Math.round(
                grandTotal
              ).toLocaleString()} XAF`
            )}
          </button>
          <p className="co-secure-note">
            <IcLock size={14} strokeWidth={1.6} /> Pago 100% seguro con cifrado
            SSL
          </p>
        </form>

        <aside className="checkout-summary">
          <h2 className="co-summary-title">Resumen del pedido</h2>
          <div className="co-summary-items">
            {items.map((item) => (
              <div key={item.id} className="co-summary-item">
                <img src={item.image} alt={item.name} />
                <div className="co-summary-item-info">
                  <p className="co-item-name">{item.name}</p>
                  <p className="co-item-cat">{item.category}</p>
                  <p className="co-item-qty">x{item.qty}</p>
                </div>
                <span className="co-item-price">
                  {(item.price * item.qty).toLocaleString()} XAF
                </span>
              </div>
            ))}
          </div>
          <div className="co-summary-totals">
            <div className="co-total-row">
              <span>Subtotal</span>
              <span>{Math.round(total).toLocaleString()} XAF</span>
            </div>
            <div className="co-total-row">
              <span>Envío</span>
              <span>
                {shipping === 0 ? (
                  <span className="co-free">Gratis</span>
                ) : (
                  `${Math.round(shipping).toLocaleString()} XAF`
                )}
              </span>
            </div>
            {shipping > 0 && (
              <p className="co-free-note">
                Envío gratis en pedidos +65.600 XAF
              </p>
            )}
            <div className="co-total-row grand">
              <span>Total</span>
              <span>{Math.round(grandTotal).toLocaleString()} XAF</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
