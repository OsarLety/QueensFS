import React, { useState, useMemo } from "react";

type Status = "unread" | "read" | "replied";
type Priority = "high" | "normal" | "low";
interface Message {
  id: string;
  from: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: Status;
  priority: Priority;
}

const SAMPLE: Message[] = [
  {
    id: "1",
    from: "Elena Martínez",
    email: "elena@email.com",
    subject: "¿Hacéis envíos a Canarias?",
    message:
      "Hola, me gustaría saber si realizáis envíos a las Islas Canarias y cuál sería el coste aproximado. Muchas gracias.",
    date: "2026-03-12T10:30:00",
    status: "unread",
    priority: "normal",
  },
  {
    id: "2",
    from: "Carlos Ruiz",
    email: "carlos@email.com",
    subject: "Problema con mi pedido #1088",
    message:
      "Buenos días, mi pedido lleva 5 días sin actualización de estado. ¿Podrían ayudarme a saber qué ha pasado?",
    date: "2026-03-12T09:15:00",
    status: "unread",
    priority: "high",
  },
  {
    id: "3",
    from: "Ana Torres",
    email: "ana@email.com",
    subject: "Consulta sobre tallas",
    message:
      "Hola, tengo dudas entre la talla M y L en el vestido midi floral. ¿Tienen guía de tallas detallada?",
    date: "2026-03-11T16:45:00",
    status: "read",
    priority: "low",
  },
  {
    id: "4",
    from: "Marta López",
    email: "marta@email.com",
    subject: "Devolución incorrecta",
    message:
      "Mandé una devolución hace dos semanas y aún no he recibido el reembolso. Necesito que me atiendan urgentemente.",
    date: "2026-03-11T14:20:00",
    status: "replied",
    priority: "high",
  },
  {
    id: "5",
    from: "Luis Fernández",
    email: "luis@email.com",
    subject: "Sugerencia de producto",
    message:
      "Sería genial que añadierais más opciones de ropa de tallas grandes. Tengo muchas amigas que os buscan y no encuentran.",
    date: "2026-03-10T11:00:00",
    status: "read",
    priority: "low",
  },
];

const P_CLASS: Record<Priority, string> = {
  high: "badge-error",
  normal: "badge-info",
  low: "badge-neutral",
};
const P_LABEL: Record<Priority, string> = {
  high: "Urgente",
  normal: "Normal",
  low: "Baja",
};
const S_CLASS: Record<Status, string> = {
  unread: "badge-warning",
  read: "badge-neutral",
  replied: "badge-success",
};
const S_LABEL: Record<Status, string> = {
  unread: "Sin leer",
  read: "Leído",
  replied: "Respondido",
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
  Send: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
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
    </svg>
  ),
};

const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [selected, setSelected] = useState<Message | null>(null);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const open = (m: Message) => {
    setSelected(m);
    setReply("");
    if (m.status === "unread") {
      setMessages((prev) =>
        prev.map((x) => (x.id === m.id ? { ...x, status: "read" } : x))
      );
    }
  };

  const sendReply = () => {
    if (!reply.trim() || !selected) return;
    setSending(true);
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((x) =>
          x.id === selected.id ? { ...x, status: "replied" } : x
        )
      );
      setSending(false);
      setReply("");
      setSelected(null);
      showToast("Respuesta enviada correctamente");
    }, 900);
  };

  const del = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
    showToast("Mensaje eliminado");
  };

  const filtered = useMemo(
    () =>
      messages.filter(
        (m) =>
          (filter === "all" || m.status === filter) &&
          (m.from.toLowerCase().includes(search.toLowerCase()) ||
            m.subject.toLowerCase().includes(search.toLowerCase()))
      ),
    [messages, search, filter]
  );

  const unread = messages.filter((m) => m.status === "unread").length;

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}
      <div className="admin-page-header">
        <div>
          <h1>Mensajes</h1>
          <p>
            {unread} sin leer · {messages.length} totales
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
            placeholder="Buscar mensajes…"
          />
        </div>
        <select
          className="admin-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
        >
          <option value="all">Todos</option>
          {(["unread", "read", "replied"] as Status[]).map((s) => (
            <option key={s} value={s}>
              {S_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {filtered.map((m) => (
          <div
            key={m.id}
            onClick={() => open(m)}
            className="admin-card"
            style={{
              cursor: "pointer",
              borderLeft:
                m.status === "unread"
                  ? "3px solid var(--admin-gold)"
                  : undefined,
              opacity: m.status === "replied" ? 0.75 : 1,
            }}
          >
            <div
              style={{
                padding: "1rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background:
                    m.status === "unread"
                      ? "var(--admin-gold-dim)"
                      : "var(--admin-surface-2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color:
                    m.status === "unread"
                      ? "var(--admin-gold)"
                      : "var(--admin-muted)",
                  flexShrink: 0,
                }}
              >
                {m.from
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontWeight: m.status === "unread" ? 700 : 500,
                      color: "var(--admin-text)",
                      fontSize: "0.88rem",
                    }}
                  >
                    {m.from}
                  </span>
                  <span
                    className={`badge ${P_CLASS[m.priority]}`}
                    style={{ fontSize: "0.6rem" }}
                  >
                    {P_LABEL[m.priority]}
                  </span>
                  <span
                    className={`badge ${S_CLASS[m.status]}`}
                    style={{ fontSize: "0.6rem" }}
                  >
                    {S_LABEL[m.status]}
                  </span>
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    color: "var(--admin-dim)",
                    fontSize: "0.83rem",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {m.subject}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--admin-muted)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {m.message}
                </div>
              </div>
              <div
                style={{
                  fontSize: "0.72rem",
                  color: "var(--admin-muted)",
                  flexShrink: 0,
                  textAlign: "right",
                }}
              >
                {new Date(m.date).toLocaleDateString("es-ES")}
                <br />
                {new Date(m.date).toLocaleTimeString("es-ES", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
              <button
                className="btn btn-danger btn-icon btn-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  del(m.id);
                }}
              >
                <I.Trash />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="admin-card">
            <div className="empty-state">
              <p>Sin mensajes</p>
            </div>
          </div>
        )}
      </div>

      {/* Detail/Reply modal */}
      {selected && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <div>
                <div className="modal-title">{selected.subject}</div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--admin-muted)",
                    marginTop: 2,
                  }}
                >
                  {selected.from} · {selected.email}
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelected(null)}>
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <div
                style={{
                  background: "var(--admin-surface-2)",
                  borderRadius: 10,
                  padding: "1rem 1.25rem",
                  marginBottom: "1.25rem",
                }}
              >
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--admin-dim)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {selected.message}
                </p>
              </div>
              <div className="form-group">
                <label>Tu respuesta</label>
                <textarea
                  className="admin-input admin-textarea"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Escribe tu respuesta aquí…"
                  rows={5}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-ghost"
                onClick={() => setSelected(null)}
              >
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={sendReply}
                disabled={!reply.trim() || sending}
              >
                <I.Send /> {sending ? "Enviando…" : "Enviar respuesta"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
