import React, { useState } from "react";

interface LoginAttempt {
  id: string;
  email: string;
  ip: string;
  location: string;
  timestamp: string;
  status: "success" | "failed";
  device: string;
}
interface ActiveSession {
  id: string;
  device: string;
  ip: string;
  location: string;
  lastActivity: string;
  current: boolean;
}

const ATTEMPTS: LoginAttempt[] = [
  {
    id: "1",
    email: "admin@fashionstar.com",
    ip: "82.103.14.22",
    location: "Madrid, ES",
    timestamp: "2026-03-13T09:15:00",
    status: "success",
    device: "Chrome / macOS",
  },
  {
    id: "2",
    email: "admin@fashionstar.com",
    ip: "45.227.108.3",
    location: "São Paulo, BR",
    timestamp: "2026-03-13T07:42:00",
    status: "failed",
    device: "Firefox / Windows",
  },
  {
    id: "3",
    email: "admin@fashionstar.com",
    ip: "45.227.108.3",
    location: "São Paulo, BR",
    timestamp: "2026-03-13T07:41:00",
    status: "failed",
    device: "Firefox / Windows",
  },
  {
    id: "4",
    email: "admin@fashionstar.com",
    ip: "45.227.108.3",
    location: "São Paulo, BR",
    timestamp: "2026-03-13T07:40:00",
    status: "failed",
    device: "Firefox / Windows",
  },
  {
    id: "5",
    email: "admin@fashionstar.com",
    ip: "91.213.51.99",
    location: "Moscú, RU",
    timestamp: "2026-03-12T22:10:00",
    status: "failed",
    device: "Desconocido",
  },
  {
    id: "6",
    email: "admin@fashionstar.com",
    ip: "82.103.14.22",
    location: "Madrid, ES",
    timestamp: "2026-03-12T18:30:00",
    status: "success",
    device: "Chrome / macOS",
  },
];

const SESSIONS: ActiveSession[] = [
  {
    id: "1",
    device: "Chrome 122 / macOS Sonoma",
    ip: "82.103.14.22",
    location: "Madrid, ES",
    lastActivity: "Ahora mismo",
    current: true,
  },
  {
    id: "2",
    device: "Safari / iPhone 15",
    ip: "82.103.14.22",
    location: "Madrid, ES",
    lastActivity: "Hace 2 horas",
    current: false,
  },
  {
    id: "3",
    device: "Chrome / Windows 11",
    ip: "91.180.33.10",
    location: "Barcelona, ES",
    lastActivity: "Hace 1 día",
    current: false,
  },
];

const BLOCKED: Array<{
  id: string;
  ip: string;
  location: string;
  reason: string;
  attempts: number;
}> = [
  {
    id: "1",
    ip: "45.227.108.3",
    location: "São Paulo, BR",
    reason: "3 intentos fallidos consecutivos",
    attempts: 3,
  },
  {
    id: "2",
    ip: "91.213.51.99",
    location: "Moscú, RU",
    reason: "IP en lista negra",
    attempts: 1,
  },
];

const I = {
  Shield: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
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

const AdminSecurity: React.FC = () => {
  const [tab, setTab] = useState<
    "overview" | "attempts" | "sessions" | "blocked"
  >("overview");
  const [blocked, setBlocked] = useState(BLOCKED);
  const [sessions, setSessions] = useState(SESSIONS);
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const unblock = (id: string) => {
    setBlocked((b) => b.filter((x) => x.id !== id));
    showToast("IP desbloqueada");
  };
  const revokeSession = (id: string) => {
    setSessions((s) => s.filter((x) => x.id !== id));
    showToast("Sesión cerrada");
  };

  const failed = ATTEMPTS.filter((a) => a.status === "failed").length;
  const suspicious = BLOCKED.length;

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}
      <div className="admin-page-header">
        <div>
          <h1>Seguridad</h1>
          <p>
            Control de acceso y actividad sospechosa del panel de administración
          </p>
        </div>
      </div>

      {suspicious > 0 && (
        <div
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 10,
            padding: "0.875rem 1.25rem",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: "0.855rem",
            color: "var(--admin-error)",
          }}
        >
          🛡️ Se detectaron <strong>{failed} intentos fallidos</strong> de inicio
          de sesión en las últimas 24h.
        </div>
      )}

      <div
        className="period-toggle"
        style={{ marginBottom: "1.5rem", display: "inline-flex" }}
      >
        {(["overview", "attempts", "sessions", "blocked"] as const).map((t) => (
          <button
            key={t}
            className={`period-btn${tab === t ? " active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "overview"
              ? "Resumen"
              : t === "attempts"
              ? "Accesos"
              : t === "sessions"
              ? "Sesiones"
              : "IPs Bloqueadas"}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid-3" style={{ marginBottom: "1rem" }}>
          {[
            {
              label: "Intentos de login (24h)",
              value: ATTEMPTS.length.toString(),
              color: "var(--admin-info)",
              Icon: I.Lock,
            },
            {
              label: "Intentos fallidos",
              value: failed.toString(),
              color: "var(--admin-error)",
              Icon: I.Lock,
            },
            {
              label: "IPs bloqueadas",
              value: suspicious.toString(),
              color: "var(--admin-warning)",
              Icon: I.Shield,
            },
            {
              label: "Sesiones activas",
              value: sessions.length.toString(),
              color: "var(--admin-success)",
              Icon: I.Check,
            },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-card-top">
                <div
                  className="stat-icon"
                  style={{ background: `${s.color}18` }}
                >
                  <span style={{ color: s.color }}>
                    <s.Icon />
                  </span>
                </div>
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "attempts" && (
        <div className="admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">
              Historial de accesos al panel
            </div>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>IP</th>
                  <th>Ubicación</th>
                  <th>Dispositivo</th>
                  <th>Fecha y hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {ATTEMPTS.map((a) => (
                  <tr key={a.id}>
                    <td
                      style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "0.8rem",
                      }}
                    >
                      {a.email}
                    </td>
                    <td
                      style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "0.78rem",
                      }}
                    >
                      {a.ip}
                    </td>
                    <td style={{ fontSize: "0.82rem" }}>{a.location}</td>
                    <td
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {a.device}
                    </td>
                    <td style={{ fontSize: "0.78rem" }}>
                      {new Date(a.timestamp).toLocaleDateString("es-ES")}{" "}
                      {new Date(a.timestamp).toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          a.status === "success"
                            ? "badge-success"
                            : "badge-error"
                        }`}
                      >
                        {a.status === "success" ? "Correcto" : "Fallido"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "sessions" && (
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          {sessions.map((s) => (
            <div key={s.id} className="admin-card">
              <div
                style={{
                  padding: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 600,
                        color: "var(--admin-text)",
                        fontSize: "0.88rem",
                      }}
                    >
                      {s.device}
                    </span>
                    {s.current && (
                      <span
                        className="badge badge-success"
                        style={{ fontSize: "0.6rem" }}
                      >
                        Sesión actual
                      </span>
                    )}
                  </div>
                  <div
                    style={{ fontSize: "0.78rem", color: "var(--admin-muted)" }}
                  >
                    {s.ip} · {s.location} · {s.lastActivity}
                  </div>
                </div>
                {!s.current && (
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => revokeSession(s.id)}
                  >
                    <I.Trash /> Cerrar sesión
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "blocked" && (
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          {blocked.length === 0 ? (
            <div className="admin-card">
              <div className="empty-state">
                <p>No hay IPs bloqueadas</p>
              </div>
            </div>
          ) : (
            blocked.map((b) => (
              <div key={b.id} className="admin-card">
                <div
                  style={{
                    padding: "1.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "DM Mono, monospace",
                          fontWeight: 700,
                          color: "var(--admin-error)",
                        }}
                      >
                        {b.ip}
                      </span>
                      <span
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--admin-muted)",
                        }}
                      >
                        · {b.location}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {b.reason} · {b.attempts} intento
                      {b.attempts !== 1 ? "s" : ""}
                    </div>
                  </div>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => unblock(b.id)}
                  >
                    <I.Check /> Desbloquear
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminSecurity;
