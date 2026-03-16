import React, { useState } from "react";
import "./UserPages.css";
import {
  IcPackage,
  IcCheck,
  IcDownload,
  IcDocument,
} from "../components/Icons";

const mockOrders = [
  {
    id: "ORD-2847",
    date: "08 Mar 2025",
    estimatedDelivery: "12 Mar 2025",
    status: "enviado",
    items: [
      {
        name: "Vestido Seda Milano",
        qty: 1,
        price: "189€",
        img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=80&q=80",
      },
      {
        name: "Tacón Suede Paris",
        qty: 1,
        price: "165€",
        img: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=80&q=80",
      },
    ],
    total: "354€",
    address: "Calle Principal 45, Malabo, Guinea Ecuatorial",
    tracking: "ES847291003GQ",
  },
  {
    id: "ORD-2651",
    date: "20 Feb 2025",
    estimatedDelivery: "25 Feb 2025",
    status: "entregado",
    items: [
      {
        name: "Bolso Cuero Florencia",
        qty: 1,
        price: "215€",
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=80&q=80",
      },
    ],
    total: "215€",
    address: "Calle Principal 45, Malabo, Guinea Ecuatorial",
    tracking: "ES651187002GQ",
  },
];

const statusConfig: Record<
  string,
  { label: string; cls: string; step: number }
> = {
  procesando: { label: "Procesando", cls: "badge-warning", step: 1 },
  enviado: { label: "En camino", cls: "badge-info", step: 2 },
  entregado: { label: "Entregado", cls: "badge-success", step: 3 },
  cancelado: { label: "Cancelado", cls: "badge-error", step: 0 },
};

const steps = ["Confirmado", "Preparando", "En camino", "Entregado"];

const Orders: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(
    mockOrders[0]?.id || null
  );
  const order = mockOrders.find((o) => o.id === selected);

  return (
    <div className="upage">
      <div className="upage-inner">
        <div className="upage-header">
          <span className="upage-eyebrow">Mi cuenta</span>
          <h1 className="upage-title">Mis Pedidos</h1>
          <p className="upage-sub">
            {mockOrders.length} pedidos activos o recientes
          </p>
        </div>

        <div className="orders-layout">
          {/* Lista lateral */}
          <div className="orders-sidebar">
            {mockOrders.map((o) => {
              const s = statusConfig[o.status];
              return (
                <div
                  key={o.id}
                  className={`order-list-item ${
                    selected === o.id ? "active" : ""
                  }`}
                  onClick={() => setSelected(o.id)}
                >
                  <div className="order-list-top">
                    <span className="order-list-id">{o.id}</span>
                    <span className={`upbadge ${s.cls}`}>{s.label}</span>
                  </div>
                  <span className="order-list-date">{o.date}</span>
                  <span className="order-list-total">{o.total}</span>
                </div>
              );
            })}
          </div>

          {/* Panel de detalle */}
          {order &&
            (() => {
              const s = statusConfig[order.status];
              return (
                <div className="order-detail">
                  {/* Timeline de seguimiento */}
                  {order.status !== "cancelado" && (
                    <div className="order-timeline">
                      {steps.map((step, i) => (
                        <div
                          key={step}
                          className={`timeline-step ${
                            i < s.step
                              ? "done"
                              : i === s.step - 1
                              ? "active"
                              : ""
                          }`}
                        >
                          <div className="timeline-dot">
                            {i < s.step ? (
                              <IcCheck size={12} strokeWidth={2.5} />
                            ) : (
                              i + 1
                            )}
                          </div>
                          <span className="timeline-label">{step}</span>
                          {i < steps.length - 1 && (
                            <div className="timeline-line" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Info del pedido */}
                  <div className="order-info-grid">
                    <div className="order-info-box">
                      <p className="detail-label">Número de pedido</p>
                      <p className="detail-value">{order.id}</p>
                    </div>
                    <div className="order-info-box">
                      <p className="detail-label">Fecha</p>
                      <p className="detail-value">{order.date}</p>
                    </div>
                    <div className="order-info-box">
                      <p className="detail-label">Entrega estimada</p>
                      <p className="detail-value">{order.estimatedDelivery}</p>
                    </div>
                    <div className="order-info-box">
                      <p className="detail-label">Seguimiento</p>
                      <p className="detail-value tracking">{order.tracking}</p>
                    </div>
                  </div>

                  {/* Artículos del pedido */}
                  <div className="order-items">
                    <p className="detail-label mb">Artículos</p>
                    {order.items.map((item) => (
                      <div key={item.name} className="order-item-row">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="order-item-img"
                        />
                        <div className="order-item-info">
                          <span className="order-item-name">{item.name}</span>
                          <span className="order-item-qty">
                            Cantidad: {item.qty}
                          </span>
                        </div>
                        <span className="order-item-price">{item.price}</span>
                      </div>
                    ))}
                  </div>

                  {/* Dirección y total */}
                  <div className="order-footer">
                    <div>
                      <p className="detail-label">Dirección de entrega</p>
                      <p className="detail-value">{order.address}</p>
                    </div>
                    <div className="order-total-box">
                      <p className="detail-label">Total del pedido</p>
                      <p className="order-total-value">{order.total}</p>
                    </div>
                  </div>

                  {/* Botón factura */}
                  <div style={{ marginTop: "1.5rem" }}>
                    <button
                      className="upage-btn-secondary sm"
                      onClick={() => {
                        const lines = [
                          "════════════════════════════════",
                          "        FASHION STAR",
                          "    Malabo, Guinea Ecuatorial",
                          "════════════════════════════════",
                          `Factura N°: ${order.id}`,
                          `Fecha: ${order.date}`,
                          `Seguimiento: ${order.tracking}`,
                          "────────────────────────────────",
                          "ARTÍCULOS:",
                          ...order.items.map(
                            (i) => `  ${i.name} x${i.qty}  →  ${i.price}`
                          ),
                          "────────────────────────────────",
                          `TOTAL: ${order.total}`,
                          "────────────────────────────────",
                          `Entrega estimada: ${order.estimatedDelivery}`,
                          `Dirección: ${order.address}`,
                          "════════════════════════════════",
                          "     Gracias por tu compra!",
                          "════════════════════════════════",
                        ];
                        const blob = new Blob([lines.join("\n")], {
                          type: "text/plain",
                        });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `factura-${order.id}.txt`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                    >
                      Descargar factura
                    </button>
                  </div>
                </div>
              );
            })()}
        </div>

        {mockOrders.length === 0 && (
          <div className="upage-empty">
            <span className="upage-empty-icon">
              <IcPackage size={52} strokeWidth={1.2} />
            </span>
            <p>No tienes pedidos activos</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
