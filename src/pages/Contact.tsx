import React, { useState } from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  const faqs = [
    {
      q: "¿Cuánto tarda el envío?",
      a: "Malabo y Bata: 24-48h. Resto del país: 3-5 días hábiles. Envío gratis en pedidos +50.000 XAF.",
    },
    {
      q: "¿Cómo hago una devolución?",
      a: "Tienes 30 días desde la recepción. Contáctanos por WhatsApp y te enviamos el formulario de devolución gratuita.",
    },
    {
      q: "¿Qué métodos de pago aceptan?",
      a: "Aceptamos transferencia bancaria, pago móvil (Bioko Pay), y pago en efectivo contra entrega.",
    },
    {
      q: "¿Puedo cambiar una talla?",
      a: "Sí. Los cambios de talla son totalmente gratuitos dentro de los 30 días, siempre que el artículo esté sin usar y con etiqueta.",
    },
  ];

  return (
    <div className="ct-page">
      {/* Hero */}
      <div className="ct-hero">
        <div className="ct-hero-inner">
          <span className="ct-eyebrow">✦ Estamos aquí para ti</span>
          <h1 className="ct-title">Contáctanos</h1>
          <p className="ct-subtitle">
            Respuesta garantizada en menos de 24 horas
          </p>
        </div>
      </div>

      {/* Tarjetas de contacto */}
      <div className="ct-cards-wrap">
        <div className="ct-cards">
          <div className="ct-card">
            <div
              className="ct-card-icon"
              style={{ background: "#eff6ff", color: "#1d4ed8" }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3>Email</h3>
            <a href="mailto:hola@fashionstar.gq">hola@fashionstar.gq</a>
            <span className="ct-card-note">Respuesta en 24h</span>
          </div>
          <div className="ct-card">
            <div
              className="ct-card-icon"
              style={{ background: "#f0fdf4", color: "#15803d" }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
              </svg>
            </div>
            <h3>WhatsApp</h3>
            <a
              href="https://wa.me/240987654321"
              target="_blank"
              rel="noopener noreferrer"
            >
              +240 987 654 321
            </a>
            <span className="ct-card-note">Respuesta inmediata</span>
          </div>
          <div className="ct-card">
            <div
              className="ct-card-icon"
              style={{ background: "#fdf4ff", color: "#86198f" }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <h3>Teléfono</h3>
            <a href="tel:+240123456789">+240 123 456 789</a>
            <span className="ct-card-note">Lun–Sáb 9:00–20:00</span>
          </div>
          <div className="ct-card">
            <div
              className="ct-card-icon"
              style={{ background: "#fff7ed", color: "#c2410c" }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>Ubicación</h3>
            <span>Malabo, Guinea Ecuatorial</span>
            <span className="ct-card-note">Mercado Central</span>
          </div>
        </div>
      </div>

      {/* Formulario + Mapa */}
      <div className="ct-main">
        {/* Formulario */}
        <div className="ct-form-wrap">
          <div className="ct-form-header">
            <h2>Envíanos un mensaje</h2>
            <p>Completa el formulario y te respondemos lo antes posible</p>
          </div>

          {sent && (
            <div className="ct-success">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              ¡Mensaje enviado! Te responderemos pronto.
            </div>
          )}

          <form className="ct-form" onSubmit={handleSubmit}>
            <div className="ct-form-row">
              <div className="ct-field">
                <label>Nombre completo *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className="ct-field">
                <label>Correo electrónico *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </div>
            <div className="ct-field">
              <label>Asunto</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
              >
                <option value="">Selecciona un asunto</option>
                <option>Consulta sobre pedido</option>
                <option>Devolución o cambio</option>
                <option>Información de producto</option>
                <option>Otros</option>
              </select>
            </div>
            <div className="ct-field">
              <label>Mensaje *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntanos en qué podemos ayudarte…"
                rows={5}
                required
              />
            </div>
            <button type="submit" className="ct-submit" disabled={sending}>
              {sending ? (
                <span className="ct-spinner" />
              ) : (
                <>
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Enviar mensaje
                </>
              )}
            </button>
          </form>
        </div>

        {/* Mapa + FAQ */}
        <div className="ct-right">
          <div className="ct-map-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63664.48285982!2d8.7159!3d3.7523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1063e1a5f7b2b2b1%3A0x1234567890abcdef!2sMalabo%2C+Guinea+Ecuatorial!5e0!3m2!1ses!2ses!4v1620000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Mapa de Fashion Star en Malabo"
            />
          </div>
          <div className="ct-faq">
            <h3>Preguntas frecuentes</h3>
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`ct-faq-item${openFaq === i ? " open" : ""}`}
              >
                <button
                  className="ct-faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{f.q}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{
                      transform: openFaq === i ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.2s",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {openFaq === i && <div className="ct-faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
