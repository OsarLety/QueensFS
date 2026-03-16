import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./UserPages.css";

const mockPurchases = [
  {
    id: "ORD-2847",
    date: "08 Mar 2025",
    items: [
      {
        name: "Vestido Seda Milano",
        qty: 1,
        price: 189,
        img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=80&q=80",
        category: "Vestidos",
      },
      {
        name: "Tacón Suede Paris",
        qty: 1,
        price: 165,
        img: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=80&q=80",
        category: "Calzado",
      },
    ],
    total: 354,
    status: "entregado",
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=80&q=80",
    address: "Calle Principal 45, Malabo, Guinea Ecuatorial",
  },
  {
    id: "ORD-2651",
    date: "20 Feb 2025",
    items: [
      {
        name: "Bolso Cuero Florencia",
        qty: 1,
        price: 215,
        img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=80&q=80",
        category: "Accesorios",
      },
    ],
    total: 215,
    status: "entregado",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=80&q=80",
    address: "Calle Principal 45, Malabo, Guinea Ecuatorial",
  },
  {
    id: "ORD-2390",
    date: "05 Ene 2025",
    items: [
      {
        name: "Blazer Lino Natural",
        qty: 1,
        price: 142,
        img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=80&q=80",
        category: "Chaquetas",
      },
      {
        name: "Vestido Seda Milano",
        qty: 1,
        price: 189,
        img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=80&q=80",
        category: "Vestidos",
      },
    ],
    total: 331,
    status: "entregado",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e5a?w=80&q=80",
    address: "Calle Principal 45, Malabo, Guinea Ecuatorial",
  },
];

const statusLabel: Record<string, { label: string; cls: string }> = {
  entregado: { label: "Entregado", cls: "badge-success" },
  enviado: { label: "En camino", cls: "badge-info" },
  procesando: { label: "Procesando", cls: "badge-warning" },
  cancelado: { label: "Cancelado", cls: "badge-error" },
};

// ── Genera y descarga una factura HTML como ventana de impresión ──
const downloadInvoice = (order: (typeof mockPurchases)[0]) => {
  const iva = order.total * 0.21;
  const subtotal = order.total - iva;

  const rows = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #f0ede8;">
        <div style="font-family:'Georgia',serif;font-size:13px;color:#0a0a0a;">${
          item.name
        }</div>
        <div style="font-size:11px;color:#999;margin-top:2px;letter-spacing:0.06em;text-transform:uppercase;">${
          item.category
        }</div>
      </td>
      <td style="padding:14px 0;border-bottom:1px solid #f0ede8;text-align:center;font-size:13px;color:#555;">${
        item.qty
      }</td>
      <td style="padding:14px 0;border-bottom:1px solid #f0ede8;text-align:right;font-size:13px;color:#0a0a0a;font-weight:500;">${item.price.toFixed(
        2
      )}€</td>
      <td style="padding:14px 0;border-bottom:1px solid #f0ede8;text-align:right;font-size:13px;color:#0a0a0a;font-weight:600;">${(
        item.price * item.qty
      ).toFixed(2)}€</td>
    </tr>
  `
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8"/>
  <title>Factura ${order.id} — Fashion Star</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet"/>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Jost',sans-serif;background:#fff;color:#0a0a0a;padding:60px;max-width:760px;margin:0 auto}
    @media print{body{padding:40px}}
  </style>
</head>
<body>
  <!-- Cabecera -->
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:48px;padding-bottom:28px;border-bottom:2px solid #0a0a0a;">
    <div>
      <div style="font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:300;letter-spacing:0.12em;color:#0a0a0a;">FASHION STAR</div>
      <div style="font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:#b8973a;margin-top:4px;">Boutique de Lujo</div>
    </div>
    <div style="text-align:right;">
      <div style="font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#999;margin-bottom:6px;">Factura</div>
      <div style="font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:400;color:#0a0a0a;">${
        order.id
      }</div>
      <div style="font-size:11px;color:#888;margin-top:4px;">${order.date}</div>
    </div>
  </div>

  <!-- Info cliente / entrega -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-bottom:44px;">
    <div>
      <div style="font-size:9px;letter-spacing:0.28em;text-transform:uppercase;color:#b8973a;margin-bottom:10px;font-weight:500;">Dirección de entrega</div>
      <div style="font-size:13px;color:#333;line-height:1.7;font-weight:300;">${
        order.address
      }</div>
    </div>
    <div style="text-align:right;">
      <div style="font-size:9px;letter-spacing:0.28em;text-transform:uppercase;color:#b8973a;margin-bottom:10px;font-weight:500;">Estado</div>
      <div style="display:inline-block;background:#f0fdf4;color:#15803d;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;padding:5px 14px;border:1px solid #bbf7d0;font-weight:500;">Entregado</div>
    </div>
  </div>

  <!-- Tabla de artículos -->
  <div style="margin-bottom:36px;">
    <div style="font-size:9px;letter-spacing:0.28em;text-transform:uppercase;color:#b8973a;margin-bottom:16px;font-weight:500;">Artículos</div>
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="border-bottom:2px solid #0a0a0a;">
          <th style="text-align:left;font-size:9px;letter-spacing:0.18em;text-transform:uppercase;color:#888;padding-bottom:10px;font-weight:500;">Producto</th>
          <th style="text-align:center;font-size:9px;letter-spacing:0.18em;text-transform:uppercase;color:#888;padding-bottom:10px;font-weight:500;">Cant.</th>
          <th style="text-align:right;font-size:9px;letter-spacing:0.18em;text-transform:uppercase;color:#888;padding-bottom:10px;font-weight:500;">Precio</th>
          <th style="text-align:right;font-size:9px;letter-spacing:0.18em;text-transform:uppercase;color:#888;padding-bottom:10px;font-weight:500;">Subtotal</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  <!-- Totales -->
  <div style="margin-left:auto;width:260px;border-top:1px solid #e8e4de;padding-top:20px;">
    <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
      <span style="font-size:12px;color:#888;font-weight:300;">Subtotal</span>
      <span style="font-size:12px;color:#0a0a0a;">${subtotal.toFixed(2)}€</span>
    </div>
    <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
      <span style="font-size:12px;color:#888;font-weight:300;">Envío</span>
      <span style="font-size:12px;color:#15803d;font-weight:500;">Gratis</span>
    </div>
    <div style="display:flex;justify-content:space-between;margin-bottom:16px;">
      <span style="font-size:12px;color:#888;font-weight:300;">IVA (21%)</span>
      <span style="font-size:12px;color:#0a0a0a;">${iva.toFixed(2)}€</span>
    </div>
    <div style="display:flex;justify-content:space-between;padding-top:14px;border-top:2px solid #0a0a0a;">
      <span style="font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:400;color:#0a0a0a;">Total</span>
      <span style="font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;color:#0a0a0a;">${order.total.toFixed(
        2
      )}€</span>
    </div>
  </div>

  <!-- Pie -->
  <div style="margin-top:60px;padding-top:24px;border-top:1px solid #f0ede8;display:flex;justify-content:space-between;align-items:center;">
    <div style="font-size:10px;color:#bbb;font-weight:300;">Fashion Star · Boutique de Lujo · Guinea Ecuatorial</div>
    <div style="font-size:10px;color:#b8973a;letter-spacing:0.1em;">GRACIAS POR TU COMPRA</div>
  </div>

  <script>window.onload=()=>window.print();</script>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
  }
};

const Purchases: React.FC = () => {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleRepeat = (order: (typeof mockPurchases)[0]) => {
    order.items.forEach((item) => {
      addItem({
        id: Math.random(),
        name: item.name,
        price: item.price,
        priceStr: `${item.price}€`,
        image: item.img,
        category: item.category,
      });
    });
    showToast(
      `✓ ${order.items.length} artículo${
        order.items.length > 1 ? "s" : ""
      } añadidos al carrito`
    );
    setTimeout(() => navigate("/cart"), 1200);
  };

  return (
    <div className="upage">
      <div className="upage-inner">
        <div className="upage-header">
          <span className="upage-eyebrow">Mi cuenta</span>
          <h1 className="upage-title">Mis Compras</h1>
          <p className="upage-sub">{mockPurchases.length} pedidos realizados</p>
        </div>

        <div className="purchase-list">
          {mockPurchases.map((p) => {
            const s = statusLabel[p.status];
            const open = selected === p.id;
            return (
              <div key={p.id} className={`purchase-card ${open ? "open" : ""}`}>
                <div
                  className="purchase-row"
                  onClick={() => setSelected(open ? null : p.id)}
                >
                  <img src={p.img} alt="" className="purchase-thumb" />
                  <div className="purchase-meta">
                    <span className="purchase-id">{p.id}</span>
                    <span className="purchase-date">{p.date}</span>
                  </div>
                  <div className="purchase-items-preview">
                    {p.items.map((i) => (
                      <span key={i.name}>{i.name}</span>
                    ))}
                  </div>
                  <div className="purchase-right">
                    <span className={`upbadge ${s.cls}`}>{s.label}</span>
                    <span className="purchase-total">{p.total}€</span>
                  </div>
                  <span className={`purchase-chevron ${open ? "rotated" : ""}`}>
                    ›
                  </span>
                </div>

                {open && (
                  <div className="purchase-detail">
                    {/* Artículos con imagen */}
                    <div className="purchase-detail-items">
                      <p className="detail-label">Artículos</p>
                      {p.items.map((item) => (
                        <div key={item.name} className="purchase-detail-item">
                          <img src={item.img} alt={item.name} />
                          <div>
                            <p className="detail-value">{item.name}</p>
                            <p style={{ fontSize: "0.72rem", color: "#999" }}>
                              Cantidad: {item.qty}
                            </p>
                          </div>
                          <span
                            className="detail-value"
                            style={{ marginLeft: "auto" }}
                          >
                            {item.price}€
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="purchase-detail-row">
                      <div>
                        <p className="detail-label">Dirección de entrega</p>
                        <p className="detail-value">{p.address}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p className="detail-label">Total del pedido</p>
                        <p className="detail-value large">{p.total}€</p>
                      </div>
                    </div>

                    <div className="purchase-detail-actions">
                      <button
                        className="upage-btn-secondary"
                        onClick={() => downloadInvoice(p)}
                      >
                        🖨 Descargar factura
                      </button>
                      <button
                        className="upage-btn-primary"
                        onClick={() => handleRepeat(p)}
                      >
                        Repetir pedido
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {toast && <div className="modal-toast">{toast}</div>}
      </div>
    </div>
  );
};

export default Purchases;
