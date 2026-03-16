import React, { useState, useMemo } from "react";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  joinedAt: string;
  orders: number;
  spent: number;
  status: "active" | "suspended";
  verified: boolean;
}

const SAMPLE: Customer[] = [
  {
    id: "1",
    name: "Elena Martínez",
    email: "elena@email.com",
    phone: "+34 611 234 567",
    joinedAt: "2025-06-12",
    orders: 8,
    spent: 892,
    status: "active",
    verified: true,
  },
  {
    id: "2",
    name: "Carlos Ruiz",
    email: "carlos@email.com",
    phone: "+34 622 345 678",
    joinedAt: "2025-08-30",
    orders: 3,
    spent: 337,
    status: "active",
    verified: true,
  },
  {
    id: "3",
    name: "Ana Torres",
    email: "ana@email.com",
    joinedAt: "2025-11-02",
    orders: 12,
    spent: 1340,
    status: "active",
    verified: false,
  },
  {
    id: "4",
    name: "Marta López",
    email: "marta@email.com",
    phone: "+34 633 456 789",
    joinedAt: "2024-02-14",
    orders: 1,
    spent: 80,
    status: "suspended",
    verified: true,
  },
  {
    id: "5",
    name: "Luis Fernández",
    email: "luis@email.com",
    phone: "+34 644 567 890",
    joinedAt: "2024-05-20",
    orders: 21,
    spent: 2310,
    status: "active",
    verified: true,
  },
  {
    id: "6",
    name: "Sara Gómez",
    email: "sara@email.com",
    joinedAt: "2025-12-01",
    orders: 0,
    spent: 0,
    status: "active",
    verified: false,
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
  Check: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
};

const AdminCustomers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<Customer | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.email.toLowerCase().includes(search.toLowerCase())
      ),
    [customers, search]
  );

  const toggleStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "active" ? "suspended" : "active" }
          : c
      )
    );
    showToast("Estado del cliente actualizado");
  };

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}
      <div className="admin-page-header">
        <div>
          <h1>Clientes</h1>
          <p>
            {customers.length} clientes registrados ·{" "}
            {customers.filter((c) => c.status === "active").length} activos
          </p>
        </div>
      </div>
      <div className="admin-toolbar">
        <div className="admin-search">
          <span className="search-icon">
            <I.Search />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente…"
          />
        </div>
      </div>
      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Registro</th>
                <th>Pedidos</th>
                <th>Total gastado</th>
                <th>Verificado</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          background: "var(--admin-gold-dim)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: "var(--admin-gold)",
                          flexShrink: 0,
                        }}
                      >
                        {c.name
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            color: "var(--admin-text)",
                          }}
                        >
                          {c.name}
                        </div>
                        <div
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--admin-muted)",
                          }}
                        >
                          {c.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    {new Date(c.joinedAt).toLocaleDateString("es-ES")}
                  </td>
                  <td style={{ textAlign: "center", fontWeight: 600 }}>
                    {c.orders}
                  </td>
                  <td style={{ fontWeight: 700, color: "var(--admin-gold)" }}>
                    €{c.spent}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    {c.verified ? (
                      <span className="badge badge-success">Verificado</span>
                    ) : (
                      <span className="badge badge-neutral">Sin verificar</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        c.status === "active" ? "badge-success" : "badge-error"
                      }`}
                    >
                      {c.status === "active" ? "Activo" : "Suspendido"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        onClick={() => setDetail(c)}
                      >
                        <I.Eye />
                      </button>
                      <button
                        className={`btn ${
                          c.status === "active" ? "btn-danger" : "btn-success"
                        } btn-sm`}
                        onClick={() => toggleStatus(c.id)}
                      >
                        {c.status === "active" ? "Suspender" : "Activar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {detail && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">Perfil de cliente</div>
              <button className="modal-close" onClick={() => setDetail(null)}>
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "var(--admin-gold-dim)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--admin-gold)",
                  }}
                >
                  {detail.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "var(--admin-text)",
                    }}
                  >
                    {detail.name}
                  </div>
                  <div
                    style={{ fontSize: "0.82rem", color: "var(--admin-muted)" }}
                  >
                    {detail.email}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 12,
                  marginBottom: "1.25rem",
                }}
              >
                {[
                  ["Pedidos", detail.orders.toString()],
                  ["Gastado", `€${detail.spent}`],
                  [
                    "Desde",
                    new Date(detail.joinedAt).toLocaleDateString("es-ES"),
                  ],
                ].map(([l, v]) => (
                  <div
                    key={l}
                    style={{
                      background: "var(--admin-surface-2)",
                      borderRadius: 8,
                      padding: "0.875rem 1rem",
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
                      {l}
                    </div>
                    <div
                      style={{ fontWeight: 800, color: "var(--admin-text)" }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              {detail.phone && (
                <div className="form-group">
                  <label>Teléfono</label>
                  <div
                    style={{ fontSize: "0.88rem", color: "var(--admin-text)" }}
                  >
                    {detail.phone}
                  </div>
                </div>
              )}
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

export default AdminCustomers;
