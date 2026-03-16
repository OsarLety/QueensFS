import React, { useState, useMemo } from "react";

type Status =
  | "pendiente"
  | "procesando"
  | "enviado"
  | "entregado"
  | "cancelado";
interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: Status;
  address: string;
}

const S_LABEL: Record<Status, string> = {
  pendiente: "Pendiente",
  procesando: "Procesando",
  enviado: "Enviado",
  entregado: "Entregado",
  cancelado: "Cancelado",
};
const S_CLASS: Record<Status, string> = {
  pendiente: "badge-warning",
  procesando: "badge-info",
  enviado: "badge-purple",
  entregado: "badge-success",
  cancelado: "badge-error",
};

const SAMPLE: Order[] = [
  {
    id: "#1089",
    customer: "Elena Martínez",
    email: "elena@email.com",
    date: "2026-03-12",
    items: 2,
    total: 248,
    status: "pendiente",
    address: "Calle Mayor 12, Madrid",
  },
  {
    id: "#1088",
    customer: "Carlos Ruiz",
    email: "carlos@email.com",
    date: "2026-03-12",
    items: 1,
    total: 119,
    status: "procesando",
    address: "Av. Diagonal 88, Barcelona",
  },
  {
    id: "#1087",
    customer: "Ana Torres",
    email: "ana@email.com",
    date: "2026-03-11",
    items: 3,
    total: 310,
    status: "enviado",
    address: "C/ Gran Vía 45, Bilbao",
  },
  {
    id: "#1086",
    customer: "Marta López",
    email: "marta@email.com",
    date: "2026-03-11",
    items: 1,
    total: 80,
    status: "entregado",
    address: "Pl. España 3, Sevilla",
  },
  {
    id: "#1085",
    customer: "Luis Fernández",
    email: "luis@email.com",
    date: "2026-03-10",
    items: 4,
    total: 512,
    status: "entregado",
    address: "C/ Colón 7, Valencia",
  },
  {
    id: "#1084",
    customer: "Sara Gómez",
    email: "sara@email.com",
    date: "2026-03-10",
    items: 1,
    total: 45,
    status: "cancelado",
    address: "Av. Libertad 22, Granada",
  },
  {
    id: "#1083",
    customer: "Pedro Sánchez",
    email: "pedro@email.com",
    date: "2026-03-09",
    items: 2,
    total: 177,
    status: "entregado",
    address: "C/ San Isidro 8, Toledo",
  },
  {
    id: "#1082",
    customer: "Laura Navarro",
    email: "laura@email.com",
    date: "2026-03-09",
    items: 1,
    total: 145,
    status: "enviado",
    address: "Paseo Gracia 60, Barcelona",
  },
];

const I = {
  Search: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Eye: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  X: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | Status>("all");
  const [detail, setDetail] = useState<Order | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filtered = useMemo(
    () =>
      orders.filter(
        (o) =>
          (statusFilter === "all" || o.status === statusFilter) &&
          (o.customer.toLowerCase().includes(search.toLowerCase()) ||
            o.id.includes(search))
      ),
    [orders, search, statusFilter]
  );

  const updateStatus = (id: string, s: Status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: s } : o))
    );
    if (detail?.id === id) setDetail((d) => (d ? { ...d, status: s } : d));
    showToast(`Estado actualizado a "${S_LABEL[s]}"`);
  };

  const totals = {
    pendiente: orders.filter((o) => o.status === "pendiente").length,
    procesando: orders.filter((o) => o.status === "procesando").length,
    enviado: orders.filter((o) => o.status === "enviado").length,
    revenue: orders
      .filter((o) => o.status === "entregado")
      .reduce((a, o) => a + o.total, 0),
  };

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}

      <div className="admin-page-header">
        <div>
          <h1>Pedidos</h1>
          <p>
            {orders.length} pedidos totales · €
            {totals.revenue.toLocaleString("es-ES")} en entregados
          </p>
        </div>
      </div>

      {/* Quick stats */}
      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        {[
          {
            label: "Pendientes",
            count: totals.pendiente,
            color: "var(--admin-warning)",
          },
          {
            label: "Procesando",
            count: totals.procesando,
            color: "var(--admin-info)",
          },
          {
            label: "Enviados",
            count: totals.enviado,
            color: "var(--admin-purple)",
          },
          {
            label: "Entregados",
            count: orders.filter((o) => o.status === "entregado").length,
            color: "var(--admin-success)",
          },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: "var(--admin-surface)",
              border: "1px solid var(--admin-border)",
              borderRadius: 10,
              padding: "0.875rem 1.25rem",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flex: 1,
              minWidth: 120,
            }}
          >
            <div
              style={{
                fontSize: "1.6rem",
                fontWeight: 800,
                color: s.color,
                letterSpacing: "-0.03em",
              }}
            >
              {s.count}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--admin-muted)" }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="admin-toolbar">
        <div className="admin-search">
          <span className="search-icon">
            <I.Search />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por cliente o nº de pedido…"
          />
        </div>
        <select
          className="admin-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
        >
          <option value="all">Todos los estados</option>
          {(Object.keys(S_LABEL) as Status[]).map((s) => (
            <option key={s} value={s}>
              {S_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Artículos</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Cambiar estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td
                    style={{
                      fontWeight: 700,
                      color: "var(--admin-gold)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {o.id}
                  </td>
                  <td>
                    <div
                      style={{ fontWeight: 600, color: "var(--admin-text)" }}
                    >
                      {o.customer}
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {o.email}
                    </div>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    {new Date(o.date).toLocaleDateString("es-ES")}
                  </td>
                  <td style={{ textAlign: "center" }}>{o.items}</td>
                  <td style={{ fontWeight: 700, color: "var(--admin-text)" }}>
                    €{o.total}
                  </td>
                  <td>
                    <span className={`badge ${S_CLASS[o.status]}`}>
                      {S_LABEL[o.status]}
                    </span>
                  </td>
                  <td>
                    <select
                      className="admin-select"
                      value={o.status}
                      onChange={(e) =>
                        updateStatus(o.id, e.target.value as Status)
                      }
                      style={{ padding: "0.35rem 0.6rem", fontSize: "0.78rem" }}
                    >
                      {(Object.keys(S_LABEL) as Status[]).map((s) => (
                        <option key={s} value={s}>
                          {S_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn btn-ghost btn-icon btn-sm"
                      onClick={() => setDetail(o)}
                    >
                      <I.Eye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {detail && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div className="modal-title">Detalle del pedido {detail.id}</div>
              <button className="modal-close" onClick={() => setDetail(null)}>
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-row" style={{ marginBottom: "1rem" }}>
                <div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--admin-muted)",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Cliente
                  </div>
                  <div style={{ fontWeight: 700, color: "var(--admin-text)" }}>
                    {detail.customer}
                  </div>
                  <div
                    style={{ fontSize: "0.82rem", color: "var(--admin-muted)" }}
                  >
                    {detail.email}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--admin-muted)",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Dirección
                  </div>
                  <div
                    style={{ fontSize: "0.88rem", color: "var(--admin-text)" }}
                  >
                    {detail.address}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, marginBottom: "1.5rem" }}>
                <div
                  style={{
                    background: "var(--admin-surface-2)",
                    borderRadius: 8,
                    padding: "0.875rem 1.25rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.68rem",
                      color: "var(--admin-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 4,
                    }}
                  >
                    Total
                  </div>
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      color: "var(--admin-gold)",
                    }}
                  >
                    €{detail.total}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--admin-surface-2)",
                    borderRadius: 8,
                    padding: "0.875rem 1.25rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.68rem",
                      color: "var(--admin-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 4,
                    }}
                  >
                    Artículos
                  </div>
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      color: "var(--admin-text)",
                    }}
                  >
                    {detail.items}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--admin-surface-2)",
                    borderRadius: 8,
                    padding: "0.875rem 1.25rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.68rem",
                      color: "var(--admin-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 4,
                    }}
                  >
                    Estado
                  </div>
                  <span className={`badge ${S_CLASS[detail.status]}`}>
                    {S_LABEL[detail.status]}
                  </span>
                </div>
              </div>
              <div className="form-group">
                <label>Cambiar estado</label>
                <select
                  className="admin-input"
                  value={detail.status}
                  onChange={(e) =>
                    updateStatus(detail.id, e.target.value as Status)
                  }
                >
                  {(Object.keys(S_LABEL) as Status[]).map((s) => (
                    <option key={s} value={s}>
                      {S_LABEL[s]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setDetail(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
