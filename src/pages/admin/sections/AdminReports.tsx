import React, { useState, useMemo } from "react";

type Status = "pending" | "reviewed" | "resolved" | "dismissed";
type Priority = "high" | "medium" | "low";
type ItemType = "product" | "review" | "user" | "message";

interface Report {
  id: string;
  reporter: string;
  reporterEmail: string;
  itemType: ItemType;
  itemTitle: string;
  reason: string;
  description: string;
  date: string;
  status: Status;
  priority: Priority;
}

const SAMPLE: Report[] = [
  {
    id: "1",
    reporter: "Carlos Ruiz",
    reporterEmail: "carlos@email.com",
    itemType: "review",
    itemTitle: "Reseña en Blazer Oversize",
    reason: "Contenido ofensivo",
    description:
      "La reseña contiene insultos y lenguaje inapropiado dirigido al vendedor.",
    date: "2026-03-12",
    status: "pending",
    priority: "high",
  },
  {
    id: "2",
    reporter: "Elena Martínez",
    reporterEmail: "elena@email.com",
    itemType: "user",
    itemTitle: "Usuario: spam_vendedor99",
    reason: "Comportamiento spam",
    description: "Este usuario envía mensajes masivos con publicidad externa.",
    date: "2026-03-11",
    status: "pending",
    priority: "high",
  },
  {
    id: "3",
    reporter: "Ana Torres",
    reporterEmail: "ana@email.com",
    itemType: "product",
    itemTitle: "Vestido Midi Floral",
    reason: "Fotos engañosas",
    description: "Las fotos del producto no corresponden al artículo recibido.",
    date: "2026-03-10",
    status: "reviewed",
    priority: "medium",
  },
  {
    id: "4",
    reporter: "Marta López",
    reporterEmail: "marta@email.com",
    itemType: "review",
    itemTitle: "Reseña en Jean Tiro Alto",
    reason: "Información falsa",
    description: "La reseña menciona características que el producto no tiene.",
    date: "2026-03-09",
    status: "resolved",
    priority: "low",
  },
  {
    id: "5",
    reporter: "Luis Fernández",
    reporterEmail: "luis@email.com",
    itemType: "message",
    itemTitle: "Mensaje de soporte #342",
    reason: "Respuesta inapropiada",
    description: "La respuesta del equipo fue grosera e incorrecta.",
    date: "2026-03-08",
    status: "dismissed",
    priority: "low",
  },
];

const S_LABEL: Record<Status, string> = {
  pending: "Pendiente",
  reviewed: "Revisado",
  resolved: "Resuelto",
  dismissed: "Desestimado",
};
const S_CLASS: Record<Status, string> = {
  pending: "badge-warning",
  reviewed: "badge-info",
  resolved: "badge-success",
  dismissed: "badge-neutral",
};
const P_CLASS: Record<Priority, string> = {
  high: "badge-error",
  medium: "badge-warning",
  low: "badge-neutral",
};
const P_LABEL: Record<Priority, string> = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
};
const T_LABEL: Record<ItemType, string> = {
  product: "Producto",
  review: "Reseña",
  user: "Usuario",
  message: "Mensaje",
};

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
};

const AdminReports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [detail, setDetail] = useState<Report | null>(null);
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const update = (id: string, status: Status) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    if (detail?.id === id) setDetail((d) => (d ? { ...d, status } : d));
    showToast(`Reporte marcado como "${S_LABEL[status]}"`);
  };

  const filtered = useMemo(
    () =>
      reports.filter(
        (r) =>
          (filter === "all" || r.status === filter) &&
          (r.reporter.toLowerCase().includes(search.toLowerCase()) ||
            r.itemTitle.toLowerCase().includes(search.toLowerCase()) ||
            r.reason.toLowerCase().includes(search.toLowerCase()))
      ),
    [reports, search, filter]
  );

  const pending = reports.filter((r) => r.status === "pending").length;

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}
      <div className="admin-page-header">
        <div>
          <h1>Reportes</h1>
          <p>
            {pending} pendientes · {reports.length} totales
          </p>
        </div>
      </div>
      {pending > 0 && (
        <div
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 10,
            padding: "0.875rem 1.25rem",
            marginBottom: "1.25rem",
            fontSize: "0.855rem",
            color: "var(--admin-error)",
          }}
        >
          🚨 Hay <strong>{pending}</strong> reporte{pending !== 1 ? "s" : ""}{" "}
          pendiente{pending !== 1 ? "s" : ""} de revisión.
        </div>
      )}
      <div className="admin-toolbar">
        <div className="admin-search">
          <span className="search-icon">
            <I.Search />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar reportes…"
          />
        </div>
        <select
          className="admin-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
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
                <th>Reportado por</th>
                <th>Elemento</th>
                <th>Motivo</th>
                <th>Fecha</th>
                <th>Prioridad</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div
                      style={{
                        fontWeight: 600,
                        color: "var(--admin-text)",
                        fontSize: "0.855rem",
                      }}
                    >
                      {r.reporter}
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {r.reporterEmail}
                    </div>
                  </td>
                  <td>
                    <span
                      className="badge badge-neutral"
                      style={{ marginBottom: 4, display: "inline-block" }}
                    >
                      {T_LABEL[r.itemType]}
                    </span>
                    <div
                      style={{ fontSize: "0.78rem", color: "var(--admin-dim)" }}
                    >
                      {r.itemTitle}
                    </div>
                  </td>
                  <td
                    style={{ fontSize: "0.82rem", color: "var(--admin-dim)" }}
                  >
                    {r.reason}
                  </td>
                  <td style={{ fontSize: "0.8rem" }}>
                    {new Date(r.date).toLocaleDateString("es-ES")}
                  </td>
                  <td>
                    <span className={`badge ${P_CLASS[r.priority]}`}>
                      {P_LABEL[r.priority]}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${S_CLASS[r.status]}`}>
                      {S_LABEL[r.status]}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        onClick={() => {
                          setDetail(r);
                          setNotes("");
                        }}
                      >
                        <I.Eye />
                      </button>
                      {r.status === "pending" && (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => update(r.id, "resolved")}
                          >
                            Resolver
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => update(r.id, "dismissed")}
                          >
                            Desestimar
                          </button>
                        </>
                      )}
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
          <div className="modal modal-lg">
            <div className="modal-header">
              <div>
                <div className="modal-title">Detalle del reporte</div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--admin-muted)",
                    marginTop: 2,
                  }}
                >
                  {T_LABEL[detail.itemType]}: {detail.itemTitle}
                </div>
              </div>
              <button className="modal-close" onClick={() => setDetail(null)}>
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginBottom: "1.25rem",
                }}
              >
                {[
                  ["Reportado por", detail.reporter],
                  ["Email", detail.reporterEmail],
                  ["Motivo", detail.reason],
                  ["Fecha", new Date(detail.date).toLocaleDateString("es-ES")],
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
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--admin-text)",
                        fontWeight: 500,
                      }}
                    >
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              <div className="form-group">
                <label>Descripción del reporte</label>
                <div
                  style={{
                    background: "var(--admin-surface-2)",
                    borderRadius: 8,
                    padding: "0.875rem 1rem",
                    fontSize: "0.88rem",
                    color: "var(--admin-dim)",
                    lineHeight: 1.6,
                  }}
                >
                  {detail.description}
                </div>
              </div>
              <div className="form-group">
                <label>Notas del administrador</label>
                <textarea
                  className="admin-input admin-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Añade notas internas sobre este reporte…"
                  rows={3}
                />
              </div>
            </div>
            <div className="modal-footer">
              {detail.status === "pending" && (
                <>
                  <button
                    className="btn btn-ghost"
                    onClick={() => update(detail.id, "dismissed")}
                  >
                    Desestimar
                  </button>
                  <button
                    className="btn btn-success"
                    onClick={() => update(detail.id, "resolved")}
                  >
                    Marcar como resuelto
                  </button>
                </>
              )}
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

export default AdminReports;
