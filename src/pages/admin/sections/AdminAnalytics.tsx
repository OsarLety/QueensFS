import React, { useState } from "react";

// ══════════════════════════════════════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════════════════════════════════════

type Period = "today" | "week" | "month" | "year";

const MONTHS = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

const INCOME_BY_PERIOD: Record<Period, number[]> = {
  today: [820, 940, 670, 1100, 880, 1250, 730, 980, 1400, 1100, 890, 1600],
  week:  [3200, 4100, 3700, 5200, 4800, 6100, 5400, 7200, 6300, 8100, 7400, 9100],
  month: [21000, 34000, 28000, 42000, 51000, 39000, 63000, 71000, 58000, 82000, 74000, 91000],
  year:  [180000, 210000, 195000, 240000, 280000, 260000, 310000, 360000, 330000, 410000, 380000, 450000],
};

const CATEGORY_INCOME = [
  { name: "Vestidos",   pct: 42, amount: "11.483 XAF", color: "#6366f1" },
  { name: "Tops",       pct: 28, amount: "7.655 XAF",  color: "#8b5cf6" },
  { name: "Pantalones", pct: 18, amount: "4.921 XAF",  color: "#06b6d4" },
  { name: "Accesorios", pct: 12, amount: "3.281 XAF",  color: "#10b981" },
];

const TOP_PRODUCTS = [
  { name: "Vestido Primavera Floral",    amount: 4200, sales: 42 },
  { name: "Top Satinado Negro",          amount: 3100, sales: 61 },
  { name: "Pantalón Wide Leg Camel",     amount: 2800, sales: 35 },
  { name: "Bolso Mini Cuero Trenzado",   amount: 2300, sales: 28 },
  { name: "Sandalia Destalonada Nude",   amount: 1900, sales: 47 },
];

const LOW_PRODUCTS = [
  { name: "Cárdigan Oversize Beige", sales: 3,  stock: 12, income: 180 },
  { name: "Falda Midi Pliegos",      sales: 5,  stock: 2,  income: 325 },
  { name: "Blazer Estructura Gris",  sales: 7,  stock: 0,  income: 490 },
  { name: "Bolso Cesta Verano",      sales: 4,  stock: 8,  income: 212 },
];

const TOP_CLIENTS = [
  { name: "Elena Martínez",  total: "3.420 XAF", orders: 14, initials: "EM", color: "#6366f1" },
  { name: "Carlos Ndong",    total: "2.890 XAF", orders: 11, initials: "CN", color: "#8b5cf6" },
  { name: "Ana Obiang",      total: "2.340 XAF", orders: 9,  initials: "AO", color: "#06b6d4" },
  { name: "María Esono",     total: "1.980 XAF", orders: 8,  initials: "ME", color: "#10b981" },
  { name: "Sophie Nguema",   total: "1.620 XAF", orders: 6,  initials: "SN", color: "#f59e0b" },
];

const KPIS: Record<Period, { revenue: string; orders: number; visitors: number; conversion: string; ticket: string }> = {
  today: { revenue: "1.840 XAF",  orders: 12,  visitors: 890,    conversion: "1.3%", ticket: "153 XAF" },
  week:  { revenue: "9.320 XAF",  orders: 64,  visitors: 4.210,  conversion: "1.8%", ticket: "145 XAF" },
  month: { revenue: "27.340 XAF", orders: 977, visitors: 12.830, conversion: "2.8%", ticket: "74 XAF"  },
  year:  { revenue: "182.100 XAF",orders: 4210,visitors: 96.200, conversion: "2.4%", ticket: "68 XAF"  },
};

// ══════════════════════════════════════════════════════════════════════════════
// ICONS
// ══════════════════════════════════════════════════════════════════════════════
const I = {
  TrendUp:   () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  Dollar:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Package:   () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Eye:       () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Percent:   () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>,
  Ticket:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  Users:     () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Award:     () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
};

// ══════════════════════════════════════════════════════════════════════════════
// PERIOD SELECTOR
// ══════════════════════════════════════════════════════════════════════════════
const PeriodSelector: React.FC<{ value: Period; onChange: (p: Period) => void }> = ({ value, onChange }) => {
  const opts: { id: Period; label: string }[] = [
    { id: "today", label: "Hoy" },
    { id: "week",  label: "Esta semana" },
    { id: "month", label: "Este mes" },
    { id: "year",  label: "Este año" },
  ];
  return (
    <div className="period-toggle">
      {opts.map(o => (
        <button key={o.id} className={`period-btn${value === o.id ? " active" : ""}`} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// KPI STRIP
// ══════════════════════════════════════════════════════════════════════════════
const KpiStrip: React.FC<{ period: Period }> = ({ period }) => {
  const d = KPIS[period];
  const items = [
    { label: "Ingresos totales",  value: d.revenue,              icon: <I.Dollar />,  color: "#6366f1", change: "+14%" },
    { label: "Pedidos totales",   value: String(d.orders),       icon: <I.Package />, color: "#10b981", change: "+8%"  },
    { label: "Visitantes únicos", value: String(d.visitors),     icon: <I.Eye />,     color: "#06b6d4", change: "+22%" },
    { label: "Tasa conversión",   value: d.conversion,           icon: <I.Percent />, color: "#8b5cf6", change: "+0,3%" },
    { label: "Ticket medio",      value: d.ticket,               icon: <I.Ticket />,  color: "#f59e0b", change: "+5%"  },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0.875rem", marginBottom: "1.5rem" }}>
      {items.map((it, i) => (
        <div key={i} className="stat-card" style={{ borderTop: `3px solid ${it.color}`, padding: "1.1rem 1.2rem" }}>
          <div className="stat-card-top" style={{ marginBottom: "0.6rem" }}>
            <div className="stat-icon" style={{ background: `${it.color}16`, width: 36, height: 36 }}>
              <span style={{ color: it.color }}>{it.icon}</span>
            </div>
            <span className="stat-trend up" style={{ fontSize: "0.65rem" }}>
              <I.TrendUp /> {it.change}
            </span>
          </div>
          <div className="stat-value" style={{ fontSize: "1.35rem" }}>{it.value}</div>
          <div className="stat-label" style={{ fontSize: "0.72rem" }}>{it.label}</div>
        </div>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// LINE CHART (reutilizable)
// ══════════════════════════════════════════════════════════════════════════════
const LineChart: React.FC<{ data: number[]; labels: string[]; color?: string }> = ({ data, labels, color = "#6366f1" }) => {
  const [tooltip, setTooltip] = useState<{ i: number } | null>(null);
  const W = 360, H = 130, PAD = { top: 14, right: 12, bottom: 26, left: 44 };
  const minV = Math.min(...data) * 0.92;
  const maxV = Math.max(...data) * 1.05;
  const sx = (i: number) => PAD.left + (i / (data.length - 1)) * (W - PAD.left - PAD.right);
  const sy = (v: number) => PAD.top + (1 - (v - minV) / (maxV - minV)) * (H - PAD.top - PAD.bottom);

  const pts = data.map((v, i) => ({ x: sx(i), y: sy(v), v, l: labels[i] }));
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L ${pts[pts.length - 1].x.toFixed(1)} ${H - PAD.bottom} L ${PAD.left} ${H - PAD.bottom} Z`;
  const yTicks = [minV, (minV + maxV) / 2, maxV];

  return (
    <div style={{ position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
        <defs>
          <linearGradient id={`lg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={color} stopOpacity="0.22"/>
            <stop offset="100%" stopColor={color} stopOpacity="0"/>
          </linearGradient>
        </defs>
        {yTicks.map((v, i) => {
          const y = sy(v);
          return (
            <g key={i}>
              <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              <text x={PAD.left - 5} y={y + 4} textAnchor="end" fontSize="8.5" fill="rgba(107,114,128,0.8)">
                {v >= 1000 ? `${(v/1000).toFixed(0)}k` : Math.round(v)}
              </text>
            </g>
          );
        })}
        {pts.map((p, i) => i % 2 === 0 && (
          <text key={i} x={p.x} y={H - 6} textAnchor="middle" fontSize="8.5" fill="rgba(107,114,128,0.8)">{p.l}</text>
        ))}
        <path d={areaD} fill={`url(#lg-${color.replace("#","")})`}/>
        <path d={pathD} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        {pts.map((p, i) => (
          <g key={i}
            onMouseEnter={() => setTooltip({ i })}
            onMouseLeave={() => setTooltip(null)}>
            <rect x={p.x - 14} y={PAD.top} width="28" height={H - PAD.top - PAD.bottom} fill="transparent" style={{ cursor: "crosshair" }}/>
            {tooltip?.i === i && <circle cx={p.x} cy={p.y} r="3.5" fill={color} stroke="var(--admin-surface)" strokeWidth="1.5"/>}
          </g>
        ))}
      </svg>
      {tooltip !== null && (
        <div style={{
          position: "absolute",
          left: `${(pts[tooltip.i].x / W) * 100}%`,
          top: `${(pts[tooltip.i].y / H) * 100}%`,
          transform: "translate(-50%,-130%)",
          background: "var(--admin-surface-3)", border: "1px solid var(--admin-border-h)",
          borderRadius: 7, padding: "4px 9px", fontSize: "0.7rem", fontWeight: 700,
          color: "var(--admin-text)", whiteSpace: "nowrap", pointerEvents: "none", zIndex: 10,
        }}>
          {pts[tooltip.i].l}: {pts[tooltip.i].v >= 1000 ? `${(pts[tooltip.i].v / 1000).toFixed(1)}k` : pts[tooltip.i].v} XAF
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// DONUT CHART
// ══════════════════════════════════════════════════════════════════════════════
const DonutChart: React.FC<{ data: typeof CATEGORY_INCOME; centerLabel: string; centerSub: string; size?: number }> = ({ data, centerLabel, centerSub, size = 140 }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const r = 48, cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let cum = 0;
  const slices = data.map((d, i) => {
    const offset = circ * (1 - cum / 100);
    const dash   = (d.pct / 100) * circ;
    cum += d.pct;
    return { ...d, offset, dash, i };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="18"/>
          {slices.map(s => (
            <circle key={s.i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth={hovered === s.i ? 22 : 18}
              strokeDasharray={`${s.dash} ${circ - s.dash}`}
              strokeDashoffset={s.offset} strokeLinecap="round"
              style={{ transition: "stroke-width 0.2s", cursor: "pointer" }}
              onMouseEnter={() => setHovered(s.i)} onMouseLeave={() => setHovered(null)}/>
          ))}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "var(--admin-text)", lineHeight: 1 }}>
            {hovered !== null ? `${data[hovered].pct}%` : centerLabel}
          </div>
          <div style={{ fontSize: "0.55rem", color: "var(--admin-muted)", marginTop: 2, textAlign: "center", maxWidth: 54 }}>
            {hovered !== null ? data[hovered].name : centerSub}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", opacity: hovered === null || hovered === i ? 1 : 0.35, transition: "opacity 0.2s", cursor: "pointer" }}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
            <div style={{ width: 9, height: 9, borderRadius: 2, background: d.color, flexShrink: 0 }}/>
            <span style={{ fontSize: "0.75rem", color: "var(--admin-dim)", flex: 1 }}>{d.name}</span>
            <span style={{ fontSize: "0.73rem", fontWeight: 700, color: "var(--admin-text)" }}>{d.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// HORIZONTAL BAR CHART
// ══════════════════════════════════════════════════════════════════════════════
const HorizontalBars: React.FC<{ data: typeof TOP_PRODUCTS }> = ({ data }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(...data.map(d => d.amount));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {data.map((d, i) => (
        <div key={i} style={{ opacity: hovered === null || hovered === i ? 1 : 0.5, transition: "opacity 0.2s" }}
          onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: "0.78rem", color: "var(--admin-dim)", maxWidth: "60%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.name}</span>
            <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--admin-text)" }}>{d.amount.toLocaleString("es")} XAF</span>
          </div>
          <div style={{ height: 7, background: "rgba(255,255,255,0.04)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              width: `${(d.amount / max) * 100}%`, height: "100%",
              background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
              borderRadius: 4, transition: "width 0.6s ease",
            }}/>
          </div>
          <div style={{ fontSize: "0.68rem", color: "var(--admin-muted)", marginTop: 3 }}>{d.sales} ventas</div>
        </div>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// SECTION HEADER (internal)
// ══════════════════════════════════════════════════════════════════════════════
const BlockHeader: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
    <div style={{ width: 28, height: 28, borderRadius: 7, background: "rgba(99,102,241,0.14)", display: "flex", alignItems: "center", justifyContent: "center", color: "#6366f1" }}>
      {icon}
    </div>
    <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--admin-muted)" }}>
      {title}
    </span>
    <div style={{ flex: 1, height: 1, background: "var(--admin-border)", marginLeft: 4 }}/>
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
const AdminAnalytics: React.FC = () => {
  const [period, setPeriod] = useState<Period>("month");

  return (
    <div>
      {/* ── Page header ── */}
      <div className="admin-page-header">
        <div>
          <h1 style={{ fontSize: "1.5rem", letterSpacing: "-0.025em" }}>Analíticas</h1>
          <p>Datos clave y rendimiento de Fashion Star</p>
        </div>
        <PeriodSelector value={period} onChange={setPeriod} />
      </div>

      {/* ══════════════════════════════════════════════
          BLOQUE 1 — KPIs generales
      ══════════════════════════════════════════════ */}
      <BlockHeader title="Resumen general" icon={<I.Dollar />} />
      <KpiStrip period={period} />

      {/* ══════════════════════════════════════════════
          BLOQUE 2 — Ingresos
      ══════════════════════════════════════════════ */}
      <BlockHeader title="Análisis de ingresos" icon={<I.Ticket />} />
      <div className="grid-1-1" style={{ marginBottom: "1.5rem" }}>
        {/* Línea */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Ingresos en el tiempo</div>
              <div className="admin-card-subtitle">Evolución mensual · XAF</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#6366f1" }}/>
              <span style={{ fontSize: "0.7rem", color: "var(--admin-muted)" }}>XAF</span>
            </div>
          </div>
          <div className="admin-card-body" style={{ paddingBottom: "0.75rem" }}>
            <LineChart data={INCOME_BY_PERIOD[period]} labels={MONTHS} color="#6366f1" />
          </div>
        </div>

        {/* Donut */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Ingresos por categoría</div>
              <div className="admin-card-subtitle">Distribución porcentual</div>
            </div>
            <span className="badge badge-purple">27,3k XAF</span>
          </div>
          <div className="admin-card-body">
            <DonutChart data={CATEGORY_INCOME} centerLabel="27,3k" centerSub="XAF total" size={145} />
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          BLOQUE 3 — Productos
      ══════════════════════════════════════════════ */}
      <BlockHeader title="Rendimiento de productos" icon={<I.Package />} />
      <div className="grid-1-1" style={{ marginBottom: "1.5rem" }}>
        {/* Barras horizontales */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Top 5 productos por ingresos</div>
              <div className="admin-card-subtitle">Ordenados por volumen de ventas</div>
            </div>
          </div>
          <div className="admin-card-body">
            <HorizontalBars data={TOP_PRODUCTS} />
          </div>
        </div>

        {/* Tabla bajo rendimiento */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Bajo rendimiento</div>
              <div className="admin-card-subtitle">Productos que necesitan atención</div>
            </div>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Ventas</th>
                  <th>Stock</th>
                  <th>Ingresos</th>
                </tr>
              </thead>
              <tbody>
                {LOW_PRODUCTS.map((p, i) => (
                  <tr key={i}>
                    <td style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--admin-text)", fontWeight: 500 }}>
                      {p.name}
                    </td>
                    <td>{p.sales}</td>
                    <td>
                      {p.stock === 0
                        ? <span className="badge badge-error">Agotado</span>
                        : p.stock < 5
                        ? <span className="badge badge-warning">{p.stock} uds</span>
                        : <span style={{ color: "var(--admin-dim)", fontSize: "0.82rem" }}>{p.stock}</span>}
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--admin-text)" }}>{p.income} XAF</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          BLOQUE 4 — Clientes
      ══════════════════════════════════════════════ */}
      <BlockHeader title="Comportamiento de clientes" icon={<I.Users />} />
      <div className="grid-1-1" style={{ marginBottom: "1rem" }}>
        {/* Ranking clientes */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Top clientes por gasto</div>
              <div className="admin-card-subtitle">Los 5 mejores compradores</div>
            </div>
            <I.Award />
          </div>
          <div style={{ padding: "0.5rem 1.5rem 1rem" }}>
            {TOP_CLIENTS.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.7rem 0", borderBottom: i < TOP_CLIENTS.length - 1 ? "1px solid var(--admin-border)" : "none" }}>
                <div style={{ width: 22, textAlign: "center", fontSize: "0.8rem", fontWeight: 800, color: i < 3 ? "#f59e0b" : "var(--admin-muted)" }}>
                  {i + 1}°
                </div>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: `${c.color}22`, border: `2px solid ${c.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.68rem", fontWeight: 800, color: c.color, flexShrink: 0 }}>
                  {c.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--admin-text)" }}>{c.name}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--admin-muted)" }}>{c.orders} pedidos</div>
                </div>
                <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--admin-text)" }}>{c.total}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recurrentes vs nuevos */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="admin-card-title">Clientes recurrentes vs nuevos</div>
              <div className="admin-card-subtitle">Porcentaje del período</div>
            </div>
          </div>
          <div className="admin-card-body">
            <DonutChart
              data={[
                { name: "Recurrentes", pct: 65, amount: "636 clientes", color: "#6366f1" },
                { name: "Nuevos",      pct: 35, amount: "341 clientes", color: "#10b981" },
              ]}
              centerLabel="65%"
              centerSub="recurrentes"
              size={145}
            />

            {/* Extra stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "1.25rem" }}>
              {[
                { label: "Tasa retención", value: "65%",  color: "#6366f1" },
                { label: "Nuevos este mes",value: "341",  color: "#10b981" },
                { label: "Valor de vida",  value: "842 XAF", color: "#8b5cf6" },
                { label: "Abandono carrito",value: "38%",  color: "#f59e0b" },
              ].map((s, i) => (
                <div key={i} style={{ background: "var(--admin-surface-2)", border: "1px solid var(--admin-border)", borderRadius: 8, padding: "0.75rem", borderLeft: `3px solid ${s.color}` }}>
                  <div style={{ fontSize: "1rem", fontWeight: 800, color: "var(--admin-text)" }}>{s.value}</div>
                  <div style={{ fontSize: "0.68rem", color: "var(--admin-muted)", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;