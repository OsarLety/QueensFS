import React, { useState } from "react";
import type { AdminSection } from "../AdminRoutes";

const WEEK = [42, 58, 51, 73, 89, 67, 94];
const DAYS = ["L", "M", "X", "J", "V", "S", "D"];
const MONTHS = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];
const SALES_DATA = [
  3200, 4100, 3700, 5200, 6300, 4800, 7100, 8200, 6900, 9100, 8400, 10200,
];

const I = {
  TrendUp: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  TrendDown: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  ),
  Users: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  ShoppingBag: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  DollarSign: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  Eye: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Star: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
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
  Flag: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  ),
  Msg: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  Box: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    </svg>
  ),
  Alert: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  ArrowRight: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
};

const KPI: React.FC<{
  label: string;
  value: string;
  change: string;
  up: boolean;
  sub?: string;
  color: string;
  icon: React.ReactNode;
  onClick?: () => void;
}> = ({ label, value, change, up, sub, color, icon, onClick }) => (
  <div
    className="stat-card"
    onClick={onClick}
    style={{ cursor: onClick ? "pointer" : "default" }}
  >
    <div className="stat-card-top">
      <div className="stat-icon" style={{ background: `${color}18` }}>
        <span style={{ color }}>{icon}</span>
      </div>
      <span className={`stat-trend ${up ? "up" : "down"}`}>
        {up ? <I.TrendUp /> : <I.TrendDown />}
        {change}
      </span>
    </div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
    {sub && (
      <div className="stat-sub" style={{ color }}>
        {sub}
      </div>
    )}
  </div>
);

interface Props {
  onNavigate: (s: AdminSection) => void;
}

const AdminDashboard: React.FC<Props> = ({ onNavigate }) => {
  const [period, setPeriod] = useState<"hoy" | "semana" | "mes">("semana");

  const maxSales = Math.max(...SALES_DATA);
  const maxWeek = Math.max(...WEEK);

  const activity = [
    {
      icon: "👤",
      bg: "rgba(59,130,246,0.15)",
      title: "Nuevo cliente registrado",
      sub: "Elena Martínez — elena@email.com",
      time: "5 min",
      badge: "Nuevo",
      badgeColor: "#3b82f6",
    },
    {
      icon: "🛍️",
      bg: "rgba(16,185,129,0.15)",
      title: "Pedido #1089 completado",
      sub: "Vestido Midi Floral · €129",
      time: "22 min",
      badge: "OK",
      badgeColor: "#10b981",
    },
    {
      icon: "⭐",
      bg: "rgba(245,158,11,0.15)",
      title: "Nueva reseña 5 estrellas",
      sub: "Blazer Oversize Negro — Carlos R.",
      time: "1h",
      badge: "Reseña",
      badgeColor: "#f59e0b",
    },
    {
      icon: "🚨",
      bg: "rgba(239,68,68,0.15)",
      title: "Reseña reportada",
      sub: "2 usuarios marcaron contenido inapropiado",
      time: "2h",
      badge: "Urgente",
      badgeColor: "#ef4444",
    },
    {
      icon: "📦",
      bg: "rgba(139,92,246,0.15)",
      title: "Stock bajo: Camiseta Lino",
      sub: "Quedan 3 unidades — reponer pronto",
      time: "3h",
      badge: "Stock",
      badgeColor: "#8b5cf6",
    },
    {
      icon: "💬",
      bg: "rgba(226,185,111,0.15)",
      title: "Mensaje de cliente",
      sub: "Consulta sobre tallas — Ana López",
      time: "5h",
      badge: "Mensaje",
      badgeColor: "#e2b96f",
    },
  ];

  const pending = [
    {
      label: "Pedidos pendientes de envío",
      count: 3,
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.12)",
      section: "orders" as AdminSection,
      Icon: I.Box,
    },
    {
      label: "Reseñas sin moderar",
      count: 5,
      color: "#8b5cf6",
      bg: "rgba(139,92,246,0.12)",
      section: "reviews" as AdminSection,
      Icon: I.Star,
    },
    {
      label: "Reportes pendientes",
      count: 2,
      color: "#ef4444",
      bg: "rgba(239,68,68,0.12)",
      section: "reports" as AdminSection,
      Icon: I.Flag,
    },
    {
      label: "Mensajes sin responder",
      count: 2,
      color: "#3b82f6",
      bg: "rgba(59,130,246,0.12)",
      section: "messages" as AdminSection,
      Icon: I.Msg,
    },
    {
      label: "Productos sin imagen",
      count: 4,
      color: "#6b7280",
      bg: "rgba(107,114,128,0.12)",
      section: "products" as AdminSection,
      Icon: I.Box,
    },
  ];

  const topProducts = [
    {
      name: "Blazer Oversize Negro",
      sales: 34,
      revenue: "€2,380",
      cat: "Chaquetas",
    },
    {
      name: "Vestido Midi Floral",
      sales: 28,
      revenue: "€3,612",
      cat: "Vestidos",
    },
    { name: "Jean Tiro Alto", sales: 22, revenue: "€1,760", cat: "Pantalones" },
    { name: "Camiseta Lino Beige", sales: 19, revenue: "€855", cat: "Tops" },
  ];

  return (
    <div>
      {/* Header row */}
      <div className="admin-page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Resumen general de Fashion Star</p>
        </div>
        <div className="period-toggle">
          {(["hoy", "semana", "mes"] as const).map((p) => (
            <button
              key={p}
              className={`period-btn${period === p ? " active" : ""}`}
              onClick={() => setPeriod(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="stats-grid">
        <KPI
          label="Clientes totales"
          value="1,248"
          change="+14%"
          up
          icon={<I.Users />}
          color="#3b82f6"
          sub="38 nuevos esta semana"
          onClick={() => onNavigate("customers")}
        />
        <KPI
          label="Pedidos del período"
          value="89"
          change="+8%"
          up
          icon={<I.ShoppingBag />}
          color="#10b981"
          sub="3 pendientes de envío"
          onClick={() => onNavigate("orders")}
        />
        <KPI
          label="Ingresos"
          value="€7,340"
          change="+22%"
          up
          icon={<I.DollarSign />}
          color="#e2b96f"
          sub="Media: €82 por pedido"
        />
        <KPI
          label="Visitas a la tienda"
          value="12,830"
          change="+15%"
          up
          icon={<I.Eye />}
          color="#8b5cf6"
          sub="Tasa conversión: 2.8%"
        />
      </div>

      {/* Main grid */}
      <div className="grid-2-1" style={{ marginBottom: "1rem" }}>
        {/* Gráfico de ventas */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Ventas mensuales</div>
              <div className="admin-card-subtitle">
                Ingresos por mes · año actual
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "var(--admin-gold)",
                  letterSpacing: "-0.03em",
                }}
              >
                €82.4k
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "var(--admin-success)",
                  fontWeight: 600,
                }}
              >
                +22% vs año anterior
              </div>
            </div>
          </div>
          <div className="admin-card-body">
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 6,
                height: 110,
              }}
            >
              {SALES_DATA.map((v, i) => {
                const pct = (v / maxSales) * 100;
                const isLast = i === SALES_DATA.length - 1;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 5,
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        width: "100%",
                        borderRadius: "4px 4px 0 0",
                        background: isLast
                          ? "rgba(226,185,111,0.15)"
                          : "var(--admin-surface-2)",
                        display: "flex",
                        alignItems: "flex-end",
                      }}
                    >
                      <div
                        style={{
                          width: "100%",
                          height: `${pct}%`,
                          background: isLast
                            ? "var(--admin-gold)"
                            : "rgba(226,185,111,0.35)",
                          borderRadius: "4px 4px 0 0",
                          transition: "height 0.4s ease",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: "0.6rem",
                        color: isLast
                          ? "var(--admin-gold)"
                          : "var(--admin-muted)",
                        fontWeight: isLast ? 700 : 400,
                      }}
                    >
                      {MONTHS[i]}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Category breakdown */}
            <div
              style={{
                marginTop: 16,
                paddingTop: 14,
                borderTop: "1px solid var(--admin-border)",
                display: "flex",
                gap: 16,
              }}
            >
              {[
                { label: "Vestidos", pct: 38, color: "#e2b96f" },
                { label: "Tops", pct: 27, color: "#8b5cf6" },
                { label: "Pantalones", pct: 20, color: "#3b82f6" },
                { label: "Accesorios", pct: 15, color: "#10b981" },
              ].map((c) => (
                <div key={c.label} style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.7rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {c.label}
                    </span>
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: c.color,
                      }}
                    >
                      {c.pct}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 3,
                      background: "var(--admin-surface-3)",
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${c.pct}%`,
                        background: c.color,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tareas pendientes */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div className="admin-card-title">Tareas pendientes</div>
          </div>
          <div className="admin-card-body" style={{ padding: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {pending.map((t) => (
                <div
                  key={t.label}
                  onClick={() => onNavigate(t.section)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    background: "var(--admin-surface-2)",
                    borderRadius: 8,
                    border: "1px solid var(--admin-border)",
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = t.color + "60")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "var(--admin-border)")
                  }
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: t.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: t.color,
                    }}
                  >
                    <t.Icon />
                  </div>
                  <span
                    style={{
                      flex: 1,
                      fontSize: "0.8rem",
                      color: "var(--admin-dim)",
                    }}
                  >
                    {t.label}
                  </span>
                  <span
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      color: t.color,
                    }}
                  >
                    {t.count}
                  </span>
                  <span style={{ color: "var(--admin-muted)" }}>
                    <I.ArrowRight />
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 12,
                padding: "10px 12px",
                background: "var(--admin-gold-dim-2)",
                border: "1px solid rgba(226,185,111,0.2)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ color: "var(--admin-gold)" }}>
                <I.Alert />
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "var(--admin-gold)",
                  fontWeight: 600,
                }}
              >
                16 acciones requieren atención
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid-2-1">
        {/* Actividad reciente */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Actividad reciente</div>
              <div className="admin-card-subtitle">
                Últimas acciones en la plataforma
              </div>
            </div>
          </div>
          <div style={{ padding: "0.5rem 1.5rem" }}>
            {activity.map((a, i) => (
              <div key={i} className="activity-item">
                <div
                  className="activity-icon"
                  style={{ background: a.bg, fontSize: "0.95rem" }}
                >
                  {a.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="activity-title">{a.title}</div>
                  <div className="activity-sub">{a.sub}</div>
                </div>
                <div className="activity-time">
                  <div
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: a.badgeColor,
                      background: a.badgeColor + "18",
                      padding: "2px 7px",
                      borderRadius: 10,
                      marginBottom: 2,
                      textAlign: "center",
                    }}
                  >
                    {a.badge}
                  </div>
                  {a.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Columna derecha */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Top products */}
          <div className="admin-card">
            <div className="admin-card-header">
              <div className="admin-card-title">Top productos</div>
            </div>
            <div style={{ padding: "0.75rem 1.25rem" }}>
              {topProducts.map((p, i) => (
                <div
                  key={p.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background:
                        i === 0
                          ? "var(--admin-gold-dim)"
                          : "var(--admin-surface-2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      color:
                        i === 0 ? "var(--admin-gold)" : "var(--admin-muted)",
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "var(--admin-text)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.68rem",
                        color: "var(--admin-muted)",
                      }}
                    >
                      {p.cat} · {p.sales} uds
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "var(--admin-gold)",
                    }}
                  >
                    {p.revenue}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resumen del mes */}
          <div
            style={{
              background: "linear-gradient(135deg, #1a1508 0%, #211b08 100%)",
              border: "1px solid rgba(226,185,111,0.2)",
              borderRadius: 14,
              padding: "1.25rem",
            }}
          >
            <div
              style={{
                fontSize: "0.88rem",
                fontWeight: 700,
                color: "var(--admin-gold)",
                marginBottom: 14,
              }}
            >
              Resumen del mes
            </div>
            {[
              ["Nuevos clientes", "+83"],
              ["Pedidos totales", "312"],
              ["Ticket medio", "€74"],
              ["Satisfacción", "4.8 / 5"],
              ["Tasa devolución", "1.2%"],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: 8,
                  marginBottom: 8,
                  borderBottom: "1px solid rgba(226,185,111,0.1)",
                }}
              >
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "rgba(226,185,111,0.6)",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    color: "var(--admin-gold)",
                  }}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
