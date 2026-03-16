import React, { useState, useMemo } from "react";

type Status = "published" | "pending" | "reported" | "deleted";
interface Review {
  id: string;
  author: string;
  product: string;
  rating: number;
  content: string;
  date: string;
  status: Status;
  reports?: number;
}

const SAMPLE: Review[] = [
  {
    id: "1",
    author: "Elena Martínez",
    product: "Blazer Oversize Negro",
    rating: 5,
    content:
      "Calidad increíble, el tejido es muy bueno y el corte queda perfecto. 100% recomendable.",
    date: "2026-03-12",
    status: "published",
  },
  {
    id: "2",
    author: "Carlos Ruiz",
    product: "Vestido Midi Floral",
    rating: 4,
    content:
      "Muy bonito, tal y como en las fotos. El envío fue rápido. Le pongo 4 porque la talla M va un poco pequeña.",
    date: "2026-03-11",
    status: "published",
  },
  {
    id: "3",
    author: "Ana Torres",
    product: "Jean Tiro Alto",
    rating: 5,
    content:
      "Los mejores jeans que he comprado en años. Ya voy por el segundo par.",
    date: "2026-03-10",
    status: "pending",
  },
  {
    id: "4",
    author: "Pedro Sánchez",
    product: "Camiseta Lino Beige",
    rating: 2,
    content:
      "Contenido inapropiado eliminado por el equipo. Este texto es una demo de reseña reportada.",
    date: "2026-03-09",
    status: "reported",
    reports: 3,
  },
  {
    id: "5",
    author: "Laura Navarro",
    product: "Bolso Estructurado Camel",
    rating: 5,
    content:
      "Exactamente lo que buscaba. Material resistente y diseño elegante.",
    date: "2026-03-08",
    status: "published",
  },
  {
    id: "6",
    author: "Marta López",
    product: "Falda Plisada Midi",
    rating: 3,
    content:
      "Bonita pero la tela es muy fina para el precio. La devolvería si el proceso fuese más sencillo.",
    date: "2026-03-07",
    status: "pending",
  },
];

const S_LABEL: Record<Status, string> = {
  published: "Publicada",
  pending: "Pendiente",
  reported: "Reportada",
  deleted: "Eliminada",
};
const S_CLASS: Record<Status, string> = {
  published: "badge-success",
  pending: "badge-warning",
  reported: "badge-error",
  deleted: "badge-neutral",
};

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <span style={{ color: "var(--admin-gold)", fontSize: "0.8rem" }}>
    {"★".repeat(n)}
    {"☆".repeat(5 - n)}
  </span>
);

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
  Trash: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  ),
};

const AdminReviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };
  const update = (id: string, status: Status) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Reseña ${S_LABEL[status].toLowerCase()}`);
  };

  const filtered = useMemo(
    () =>
      reviews.filter(
        (r) =>
          (filter === "all" || r.status === filter) &&
          (r.author.toLowerCase().includes(search.toLowerCase()) ||
            r.product.toLowerCase().includes(search.toLowerCase()))
      ),
    [reviews, search, filter]
  );

  const pending = reviews.filter((r) => r.status === "pending").length;
  const reported = reviews.filter((r) => r.status === "reported").length;

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}
      <div className="admin-page-header">
        <div>
          <h1>Reseñas</h1>
          <p>
            {reviews.length} reseñas totales · {pending} pendientes · {reported}{" "}
            reportadas
          </p>
        </div>
      </div>
      {(pending > 0 || reported > 0) && (
        <div
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: 10,
            padding: "0.875rem 1.25rem",
            marginBottom: "1.25rem",
            fontSize: "0.855rem",
            color: "var(--admin-warning)",
          }}
        >
          ⚠️ Hay <strong>{pending + reported}</strong> reseña
          {pending + reported !== 1 ? "s" : ""} que requieren revisión.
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
            placeholder="Buscar por autor o producto…"
          />
        </div>
        <select
          className="admin-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
        >
          <option value="all">Todas</option>
          {(Object.keys(S_LABEL) as Status[]).map((s) => (
            <option key={s} value={s}>
              {S_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {filtered.length === 0 ? (
          <div className="admin-card">
            <div className="empty-state">
              <p>Sin reseñas para este filtro</p>
            </div>
          </div>
        ) : (
          filtered.map((r) => (
            <div
              key={r.id}
              className="admin-card"
              style={{
                borderLeft:
                  r.status === "reported"
                    ? "3px solid var(--admin-error)"
                    : r.status === "pending"
                    ? "3px solid var(--admin-warning)"
                    : undefined,
              }}
            >
              <div style={{ padding: "1.25rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 12,
                    marginBottom: "0.75rem",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: "var(--admin-surface-2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "var(--admin-dim)",
                        flexShrink: 0,
                      }}
                    >
                      {r.author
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
                          fontSize: "0.88rem",
                        }}
                      >
                        {r.author}
                      </div>
                      <div
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--admin-muted)",
                        }}
                      >
                        en{" "}
                        <strong style={{ color: "var(--admin-dim)" }}>
                          {r.product}
                        </strong>{" "}
                        · {new Date(r.date).toLocaleDateString("es-ES")}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexShrink: 0,
                    }}
                  >
                    <Stars n={r.rating} />
                    <span className={`badge ${S_CLASS[r.status]}`}>
                      {S_LABEL[r.status]}
                    </span>
                    {r.reports && (
                      <span
                        style={{
                          fontSize: "0.7rem",
                          color: "var(--admin-error)",
                        }}
                      >
                        ({r.reports} reportes)
                      </span>
                    )}
                  </div>
                </div>
                <p
                  style={{
                    fontSize: "0.855rem",
                    color: "var(--admin-dim)",
                    lineHeight: 1.6,
                    margin: "0 0 1rem",
                  }}
                >
                  {r.content}
                </p>
                <div style={{ display: "flex", gap: 8 }}>
                  {r.status !== "published" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => update(r.id, "published")}
                    >
                      <I.Check /> Aprobar
                    </button>
                  )}
                  {r.status !== "deleted" && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => update(r.id, "deleted")}
                    >
                      <I.Trash /> Eliminar
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminReviews;
