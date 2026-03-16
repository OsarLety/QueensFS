/**
 * AdminSettings — Fashion Star
 * ─────────────────────────────────────────────────────────────────────────────
 * Conectado a SiteConfigContext.
 * Cada cambio en Apariencia actualiza las CSS variables del DOM EN TIEMPO REAL.
 * El botón "Guardar" persiste a localStorage.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import React, { useState, useEffect } from "react";
import { useSiteConfig } from "../../../context/SiteConfigContext";
import type {
  AppearanceConfig,
  GeneralConfig,
  ShippingConfig,
  NotificationConfig,
  SecurityConfig,
  BorderRadius,
  FontSize,
  Language,
  FontFamily,
} from "../../../context/SiteConfigContext";

// ══════════════════════════════════════════════════════════════════════════════
// ICONS — outline sin relleno
// ══════════════════════════════════════════════════════════════════════════════
const Ic = {
  Store: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Palette: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="13.5" cy="6.5" r=".5" />
      <circle cx="17.5" cy="10.5" r=".5" />
      <circle cx="8.5" cy="7.5" r=".5" />
      <circle cx="6.5" cy="12.5" r=".5" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  Truck: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  Bell: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  Database: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  Eye: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Download: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  AlertTriangle: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Check: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  RefreshCw: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  ),
};

// ══════════════════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ══════════════════════════════════════════════════════════════════════════════

const Toggle: React.FC<{
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ checked, onChange }) => (
  <label className="toggle">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />
    <span className="toggle-track" />
  </label>
);

/** Input de color: cuadro de color + input hex, con preview */
const ColorPicker: React.FC<{
  label: string;
  desc?: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ label, desc, value, onChange }) => (
  <div className="form-group">
    <label>{label}</label>
    {desc && (
      <div
        style={{
          fontSize: "0.75rem",
          color: "var(--admin-muted)",
          marginBottom: "0.5rem",
        }}
      >
        {desc}
      </div>
    )}
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          position: "relative",
          width: 44,
          height: 36,
          borderRadius: 8,
          overflow: "hidden",
          border: "2px solid var(--admin-border)",
          flexShrink: 0,
        }}
      >
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            position: "absolute",
            inset: "-4px",
            width: "calc(100% + 8px)",
            height: "calc(100% + 8px)",
            cursor: "pointer",
            border: "none",
            padding: 0,
          }}
        />
      </div>
      <input
        className="admin-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="#000000"
        style={{
          fontFamily: "DM Mono, monospace",
          maxWidth: 120,
          fontSize: "0.82rem",
        }}
      />
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 6,
          background: value,
          border: "1px solid var(--admin-border)",
          flexShrink: 0,
        }}
      />
    </div>
  </div>
);

/** Fila toggle con label y descripción */
const ToggleRow: React.FC<{
  label: string;
  desc?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, desc, checked, onChange }) => (
  <div className="toggle-row">
    <div>
      <div className="toggle-label">{label}</div>
      {desc && <div className="toggle-desc">{desc}</div>}
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
);

// ══════════════════════════════════════════════════════════════════════════════
// TAB DEFINITIONS
// ══════════════════════════════════════════════════════════════════════════════
type Tab =
  | "general"
  | "appearance"
  | "shipping"
  | "notifications"
  | "security"
  | "backup";

const TABS: Array<{ id: Tab; label: string; Icon: React.FC }> = [
  { id: "general", label: "Información general", Icon: Ic.Store },
  { id: "appearance", label: "Apariencia", Icon: Ic.Palette },
  { id: "shipping", label: "Envíos", Icon: Ic.Truck },
  { id: "notifications", label: "Notificaciones", Icon: Ic.Bell },
  { id: "security", label: "Seguridad", Icon: Ic.Lock },
  { id: "backup", label: "Datos y backup", Icon: Ic.Database },
];

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
const AdminSettings: React.FC = () => {
  const {
    config,
    updateGeneral,
    updateAppearance,
    updateShipping,
    updateNotifications,
    updateSecurity,
    saveConfig,
  } = useSiteConfig();

  const [tab, setTab] = useState<Tab>("general");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Copias locales para editar antes de "aplicar en vivo"
  // Cada cambio en appearance se aplica INMEDIATAMENTE al DOM via updateAppearance
  // que a su vez dispara el useEffect del Provider.

  const g = config.general;
  const a = config.appearance;
  const sh = config.shipping;
  const n = config.notifications;
  const sc = config.security;

  // ── Guardar (persistir a localStorage) ───────────────────────────────────
  const handleSave = () => {
    setSaving(true);
    saveConfig();
    setTimeout(() => {
      setSaving(false);
      setToast({
        type: "success",
        msg: "Configuración guardada correctamente",
      });
      setTimeout(() => setToast(null), 3000);
    }, 700);
  };

  // ── Reset apariencia a defaults ───────────────────────────────────────────
  const handleResetAppearance = () => {
    updateAppearance({
      colorPrimary: "#e2b96f",
      colorSecondary: "#c9962a",
      colorBg: "#fdfaf5",
      colorCard: "#ffffff",
      colorTextPrimary: "#1c1c1a",
      colorTextSecondary: "#6b6b5f",
      borderRadius: "normal",
      fontSize: "md",
      language: "es",
      fontFamily: "DM Sans",
    });
    setToast({
      type: "success",
      msg: "Apariencia restaurada a valores originales",
    });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Preview box (small live preview in appearance tab) ───────────────────
  const LivePreview: React.FC = () => (
    <div
      style={{
        border: "1px solid var(--admin-border)",
        borderRadius: 12,
        overflow: "hidden",
        background: a.colorBg,
        marginTop: "1.5rem",
      }}
    >
      <div
        style={{
          padding: "0.5rem 1rem",
          background: "#1a1a2e",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#ff5f57",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#febc2e",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#28c840",
          }}
        />
        <div
          style={{
            marginLeft: "auto",
            fontSize: "0.65rem",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          Vista previa en tiempo real
        </div>
      </div>
      <div style={{ padding: "1.25rem" }}>
        {/* Mini navbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.6rem 1rem",
            background: a.colorCard,
            borderRadius:
              a.borderRadius === "sharp"
                ? 4
                : a.borderRadius === "normal"
                ? 8
                : 14,
            marginBottom: "0.75rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "0.88rem",
              color: a.colorTextPrimary,
            }}
          >
            {g.storeName}
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            {["Inicio", "Colección", "Contacto"].map((l) => (
              <span
                key={l}
                style={{ fontSize: "0.65rem", color: a.colorTextSecondary }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
        {/* Mini hero */}
        <div
          style={{
            background: a.colorCard,
            borderRadius:
              a.borderRadius === "sharp"
                ? 4
                : a.borderRadius === "normal"
                ? 8
                : 14,
            padding: "1rem",
            marginBottom: "0.75rem",
          }}
        >
          <div
            style={{
              fontSize: "0.72rem",
              color: a.colorTextSecondary,
              marginBottom: 4,
            }}
          >
            Nueva colección
          </div>
          <div
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: a.colorTextPrimary,
              fontFamily: "'Playfair Display', serif",
              marginBottom: "0.5rem",
            }}
          >
            Haute Couture
          </div>
          <button
            style={{
              background: a.colorPrimary,
              color: a.colorTextPrimary,
              border: "none",
              borderRadius:
                a.borderRadius === "sharp"
                  ? 3
                  : a.borderRadius === "normal"
                  ? 6
                  : 10,
              padding: "0.35rem 0.9rem",
              fontSize: "0.68rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Explorar
          </button>
        </div>
        {/* Mini cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "0.5rem",
          }}
        >
          {["Vestidos", "Bolsos", "Zapatos"].map((cat) => (
            <div
              key={cat}
              style={{
                background: a.colorCard,
                borderRadius:
                  a.borderRadius === "sharp"
                    ? 4
                    : a.borderRadius === "normal"
                    ? 8
                    : 14,
                padding: "0.5rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  height: 28,
                  background: `${a.colorPrimary}22`,
                  borderRadius: 4,
                  marginBottom: 4,
                }}
              />
              <div
                style={{
                  fontSize: "0.62rem",
                  color: a.colorTextPrimary,
                  fontWeight: 600,
                }}
              >
                {cat}
              </div>
              <div style={{ fontSize: "0.55rem", color: a.colorTextSecondary }}>
                € 89.00
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.type === "success" ? <Ic.Check /> : <Ic.AlertTriangle />}
          {toast.msg}
        </div>
      )}

      {/* Page header */}
      <div className="admin-page-header">
        <div>
          <h1>Configuración</h1>
          <p>
            Administra todos los ajustes de {g.storeName}. Los cambios de
            apariencia se aplican en tiempo real.
          </p>
        </div>
        <div className="admin-page-actions">
          <button
            className="btn btn-ghost"
            onClick={handleResetAppearance}
            title="Restaurar apariencia por defecto"
          >
            <Ic.RefreshCw /> Restaurar apariencia
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
      </div>

      <div className="settings-layout">
        {/* Sidebar nav */}
        <div className="settings-nav-list">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`settings-nav-btn${tab === t.id ? " active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <t.Icon /> {t.label}
            </button>
          ))}
        </div>

        {/* Panel content */}
        <div className="settings-panel">
          {/* ────────────────────────────────────────────────────────────────
              GENERAL
          ──────────────────────────────────────────────────────────────── */}
          {tab === "general" && (
            <>
              <div className="settings-section">
                <div className="settings-section-title">
                  Información de la tienda
                </div>
                <div className="settings-section-desc">
                  Estos datos aparecen en el navbar, el footer, los emails y el
                  título del navegador automáticamente.
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre de la tienda</label>
                    <input
                      className="admin-input"
                      value={g.storeName}
                      onChange={(e) =>
                        updateGeneral({ storeName: e.target.value })
                      }
                      placeholder="Fashion Star"
                    />
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                        marginTop: 4,
                      }}
                    >
                      Se actualiza en navbar, footer y pestaña del navegador
                      automáticamente.
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Tagline / subtítulo</label>
                    <input
                      className="admin-input"
                      value={g.storeTagline}
                      onChange={(e) =>
                        updateGeneral({ storeTagline: e.target.value })
                      }
                      placeholder="Haute Couture & Style"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email de contacto</label>
                    <input
                      className="admin-input"
                      type="email"
                      value={g.email}
                      onChange={(e) => updateGeneral({ email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Teléfono</label>
                    <input
                      className="admin-input"
                      value={g.phone}
                      onChange={(e) => updateGeneral({ phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Dirección</label>
                  <input
                    className="admin-input"
                    value={g.address}
                    onChange={(e) => updateGeneral({ address: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Descripción de la tienda</label>
                  <textarea
                    className="admin-input admin-textarea"
                    rows={3}
                    value={g.description}
                    onChange={(e) =>
                      updateGeneral({ description: e.target.value })
                    }
                    style={{ resize: "vertical" }}
                  />
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--admin-muted)",
                      marginTop: 4,
                    }}
                  >
                    Aparece en el footer de la web.
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-section-title">Moneda y región</div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Moneda</label>
                    <select
                      className="admin-input"
                      style={{ maxWidth: 200 }}
                      value={g.currency}
                      onChange={(e) =>
                        updateGeneral({
                          currency: e.target.value as GeneralConfig["currency"],
                        })
                      }
                    >
                      <option value="EUR">EUR — Euro (€)</option>
                      <option value="USD">USD — Dólar ($)</option>
                      <option value="GBP">GBP — Libra (£)</option>
                      <option value="XAF">XAF — Franco CFA</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ────────────────────────────────────────────────────────────────
              APARIENCIA — todos los tokens, preview en vivo
          ──────────────────────────────────────────────────────────────── */}
          {tab === "appearance" && (
            <>
              {/* Nota de comportamiento */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                  background: "rgba(var(--admin-gold-rgb,201,150,42),0.08)",
                  border: "1px solid rgba(201,150,42,0.25)",
                  borderRadius: 10,
                  padding: "0.875rem 1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <Ic.Eye />
                <div
                  style={{ fontSize: "0.82rem", color: "var(--admin-text)" }}
                >
                  <strong>Los cambios se aplican en tiempo real</strong> en toda
                  la web — navbar, footer, botones, cards y textos. Usa el
                  &quot;Guardar cambios&quot; para persistirlos entre sesiones.
                </div>
              </div>

              {/* Colores */}
              <div className="settings-section">
                <div className="settings-section-title">Colores</div>
                <div className="settings-section-desc">
                  Todos los componentes de la web usan estas variables.
                  Cambiarlas aquí actualiza la interfaz completa.
                </div>

                <div className="form-row">
                  <ColorPicker
                    label="Color primario"
                    desc="Botones CTA, links activos, elementos destacados"
                    value={a.colorPrimary}
                    onChange={(v) => updateAppearance({ colorPrimary: v })}
                  />
                  <ColorPicker
                    label="Color secundario"
                    desc="Hover de botones, detalles, badges"
                    value={a.colorSecondary}
                    onChange={(v) => updateAppearance({ colorSecondary: v })}
                  />
                </div>

                <div className="form-row">
                  <ColorPicker
                    label="Color de fondo"
                    desc="Fondo general de toda la web (body)"
                    value={a.colorBg}
                    onChange={(v) => updateAppearance({ colorBg: v })}
                  />
                  <ColorPicker
                    label="Color de cards"
                    desc="Fondo de tarjetas, modales y superficies"
                    value={a.colorCard}
                    onChange={(v) => updateAppearance({ colorCard: v })}
                  />
                </div>

                <div className="form-row">
                  <ColorPicker
                    label="Texto principal"
                    desc="Títulos, precios y texto importante"
                    value={a.colorTextPrimary}
                    onChange={(v) => updateAppearance({ colorTextPrimary: v })}
                  />
                  <ColorPicker
                    label="Texto secundario"
                    desc="Subtítulos, descripciones, placeholders"
                    value={a.colorTextSecondary}
                    onChange={(v) =>
                      updateAppearance({ colorTextSecondary: v })
                    }
                  />
                </div>
              </div>

              {/* Bordes, tipografía e idioma */}
              <div className="settings-section">
                <div className="settings-section-title">
                  Forma, tipografía e idioma
                </div>

                <div className="form-row">
                  {/* Radio de bordes */}
                  <div className="form-group">
                    <label>Radio de bordes</label>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        marginTop: 4,
                      }}
                    >
                      {(["sharp", "normal", "rounded"] as BorderRadius[]).map(
                        (r) => (
                          <button
                            key={r}
                            onClick={() =>
                              updateAppearance({ borderRadius: r })
                            }
                            style={{
                              padding: "0.4rem 1rem",
                              border: "2px solid",
                              borderColor:
                                a.borderRadius === r
                                  ? "var(--admin-gold)"
                                  : "var(--admin-border)",
                              borderRadius:
                                r === "sharp" ? 3 : r === "normal" ? 8 : 20,
                              background:
                                a.borderRadius === r
                                  ? "rgba(201,150,42,0.12)"
                                  : "transparent",
                              color:
                                a.borderRadius === r
                                  ? "var(--admin-gold)"
                                  : "var(--admin-text-secondary)",
                              cursor: "pointer",
                              fontSize: "0.78rem",
                              fontWeight: 600,
                              transition: "all 0.15s",
                            }}
                          >
                            {r === "sharp"
                              ? "Cuadrado"
                              : r === "normal"
                              ? "Normal"
                              : "Redondeado"}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Tamaño de fuente */}
                  <div className="form-group">
                    <label>Tamaño de fuente base</label>
                    <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                      {(["sm", "md", "lg"] as FontSize[]).map((s) => (
                        <button
                          key={s}
                          onClick={() => updateAppearance({ fontSize: s })}
                          style={{
                            padding: "0.4rem 1rem",
                            border: "2px solid",
                            borderColor:
                              a.fontSize === s
                                ? "var(--admin-gold)"
                                : "var(--admin-border)",
                            borderRadius: 8,
                            background:
                              a.fontSize === s
                                ? "rgba(201,150,42,0.12)"
                                : "transparent",
                            color:
                              a.fontSize === s
                                ? "var(--admin-gold)"
                                : "var(--admin-text-secondary)",
                            cursor: "pointer",
                            fontWeight: 600,
                            transition: "all 0.15s",
                            fontSize:
                              s === "sm"
                                ? "0.72rem"
                                : s === "md"
                                ? "0.8rem"
                                : "0.9rem",
                          }}
                        >
                          {s === "sm"
                            ? "Pequeño (14px)"
                            : s === "md"
                            ? "Normal (16px)"
                            : "Grande (18px)"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  {/* Familia tipográfica */}
                  <div className="form-group">
                    <label>Tipografía principal</label>
                    <select
                      className="admin-input"
                      style={{ maxWidth: 220 }}
                      value={a.fontFamily}
                      onChange={(e) =>
                        updateAppearance({
                          fontFamily: e.target.value as FontFamily,
                        })
                      }
                    >
                      <option value="DM Sans">DM Sans</option>
                      <option value="Inter">Inter</option>
                      <option value="Poppins">Poppins</option>
                      <option value="Lato">Lato</option>
                      <option value="Nunito">Nunito</option>
                    </select>
                  </div>

                  {/* Idioma */}
                  <div className="form-group">
                    <label>Idioma de la aplicación</label>
                    <select
                      className="admin-input"
                      style={{ maxWidth: 220 }}
                      value={a.language}
                      onChange={(e) =>
                        updateAppearance({
                          language: e.target.value as Language,
                        })
                      }
                    >
                      <option value="es">🇪🇸 Español</option>
                      <option value="en">🇬🇧 English</option>
                      <option value="fr">🇫🇷 Français</option>
                      <option value="pt">🇵🇹 Português</option>
                    </select>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                        marginTop: 4,
                      }}
                    >
                      Controla el idioma global de la interfaz.
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview en vivo */}
              <div className="settings-section">
                <div className="settings-section-title">
                  <Ic.Eye /> Vista previa en tiempo real
                </div>
                <div className="settings-section-desc">
                  Esta miniatura refleja exactamente los colores y estilos
                  configurados arriba.
                </div>
                <LivePreview />
              </div>
            </>
          )}

          {/* ────────────────────────────────────────────────────────────────
              ENVÍOS
          ──────────────────────────────────────────────────────────────── */}
          {tab === "shipping" && (
            <div className="settings-section">
              <div className="settings-section-title">Opciones de envío</div>
              <div className="settings-section-desc">
                Configura las tarifas y condiciones de envío visibles para tus
                clientes.
              </div>

              <ToggleRow
                label="Envío gratuito activado"
                desc="Activa envío gratuito para pedidos que superen el umbral"
                checked={sh.freeShipping}
                onChange={(v) => updateShipping({ freeShipping: v })}
              />

              {sh.freeShipping && (
                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <label>Mínimo para envío gratuito (€)</label>
                  <input
                    className="admin-input"
                    type="number"
                    min={0}
                    value={sh.freeThreshold}
                    onChange={(e) =>
                      updateShipping({ freeThreshold: +e.target.value })
                    }
                    style={{ maxWidth: 160 }}
                  />
                </div>
              )}

              <div className="form-row" style={{ marginTop: "1rem" }}>
                <div className="form-group">
                  <label>Tarifa envío estándar (€)</label>
                  <input
                    className="admin-input"
                    type="number"
                    step="0.01"
                    min={0}
                    value={sh.standardRate}
                    onChange={(e) =>
                      updateShipping({ standardRate: +e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Tarifa envío exprés (€)</label>
                  <input
                    className="admin-input"
                    type="number"
                    step="0.01"
                    min={0}
                    value={sh.expressRate}
                    onChange={(e) =>
                      updateShipping({ expressRate: +e.target.value })
                    }
                  />
                </div>
              </div>

              <ToggleRow
                label="Envío exprés disponible"
                checked={sh.expressAvailable}
                onChange={(v) => updateShipping({ expressAvailable: v })}
              />
              <ToggleRow
                label="Envíos internacionales"
                desc="Permite envíos fuera del territorio nacional"
                checked={sh.internationalShipping}
                onChange={(v) => updateShipping({ internationalShipping: v })}
              />
            </div>
          )}

          {/* ────────────────────────────────────────────────────────────────
              NOTIFICACIONES
          ──────────────────────────────────────────────────────────────── */}
          {tab === "notifications" && (
            <div className="settings-section">
              <div className="settings-section-title">
                Notificaciones por email
              </div>
              <div className="settings-section-desc">
                Elige qué eventos generan una notificación al administrador.
              </div>
              {[
                {
                  key: "newOrder",
                  label: "Nuevo pedido",
                  desc: "Cuando se realiza un nuevo pedido",
                },
                {
                  key: "lowStock",
                  label: "Stock bajo",
                  desc: "Cuando un producto tiene menos de 5 unidades",
                },
                {
                  key: "newReview",
                  label: "Nueva reseña",
                  desc: "Cuando un cliente deja una valoración",
                },
                {
                  key: "newMessage",
                  label: "Nuevo mensaje",
                  desc: "Cuando llega un mensaje de contacto",
                },
                {
                  key: "dailyReport",
                  label: "Informe diario",
                  desc: "Resumen de actividad cada día a las 8:00",
                },
                {
                  key: "weeklyReport",
                  label: "Informe semanal",
                  desc: "Resumen de la semana cada lunes",
                },
              ].map(({ key, label, desc }) => (
                <ToggleRow
                  key={key}
                  label={label}
                  desc={desc}
                  checked={n[key as keyof NotificationConfig]}
                  onChange={(v) => updateNotifications({ [key]: v })}
                />
              ))}
            </div>
          )}

          {/* ────────────────────────────────────────────────────────────────
              SEGURIDAD
          ──────────────────────────────────────────────────────────────── */}
          {tab === "security" && (
            <>
              <div className="settings-section">
                <div className="settings-section-title">
                  Políticas de acceso
                </div>
                <div className="settings-section-desc">
                  Configura las reglas de seguridad del panel de administración.
                </div>

                <ToggleRow
                  label="Autenticación en dos pasos (2FA)"
                  desc="Añade una capa extra de seguridad al inicio de sesión"
                  checked={sc.twoFactor}
                  onChange={(v) => updateSecurity({ twoFactor: v })}
                />
                <ToggleRow
                  label="Requerir contraseña segura"
                  desc="Mínimo 8 caracteres, mayúsculas, minúsculas y números"
                  checked={sc.requireStrongPassword}
                  onChange={(v) => updateSecurity({ requireStrongPassword: v })}
                />

                <div className="form-row" style={{ marginTop: "1rem" }}>
                  <div className="form-group">
                    <label>Tiempo de sesión (minutos)</label>
                    <input
                      className="admin-input"
                      type="number"
                      min={15}
                      max={480}
                      value={sc.sessionTimeout}
                      onChange={(e) =>
                        updateSecurity({ sessionTimeout: +e.target.value })
                      }
                    />
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                        marginTop: 4,
                      }}
                    >
                      Entre 15 y 480 minutos.
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Intentos de login máximos</label>
                    <input
                      className="admin-input"
                      type="number"
                      min={3}
                      max={10}
                      value={sc.maxLoginAttempts}
                      onChange={(e) =>
                        updateSecurity({ maxLoginAttempts: +e.target.value })
                      }
                    />
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--admin-muted)",
                        marginTop: 4,
                      }}
                    >
                      Entre 3 y 10 intentos.
                    </div>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-section-title">
                  Cambiar contraseña del administrador
                </div>
                <div className="form-group">
                  <label>Contraseña actual</label>
                  <input
                    className="admin-input"
                    type="password"
                    placeholder="••••••••"
                    style={{ maxWidth: 320 }}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Nueva contraseña</label>
                    <input
                      className="admin-input"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="form-group">
                    <label>Confirmar nueva contraseña</label>
                    <input
                      className="admin-input"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <button
                  className="btn btn-ghost"
                  style={{ marginTop: "0.5rem" }}
                >
                  <Ic.Lock /> Actualizar contraseña
                </button>
              </div>
            </>
          )}

          {/* ────────────────────────────────────────────────────────────────
              BACKUP
          ──────────────────────────────────────────────────────────────── */}
          {tab === "backup" && (
            <>
              <div className="settings-section">
                <div className="settings-section-title">Exportar datos</div>
                <div className="settings-section-desc">
                  Descarga una copia de los datos de tu tienda en formato CSV.
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    marginTop: "0.75rem",
                  }}
                >
                  {[
                    {
                      label: "Productos",
                      desc: "Listado completo con precios y stock",
                    },
                    {
                      label: "Pedidos",
                      desc: "Historial completo de todos los pedidos",
                    },
                    {
                      label: "Clientes",
                      desc: "Base de datos de clientes registrados",
                    },
                    {
                      label: "Reseñas",
                      desc: "Todas las valoraciones de productos",
                    },
                  ].map(({ label, desc }) => (
                    <div
                      key={label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.875rem 1rem",
                        background: "var(--admin-surface-2)",
                        borderRadius: 8,
                        border: "1px solid var(--admin-border)",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: "0.855rem",
                            color: "var(--admin-text)",
                          }}
                        >
                          Exportar {label} (CSV)
                        </div>
                        <div
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--admin-muted)",
                          }}
                        >
                          {desc}
                        </div>
                      </div>
                      <button className="btn btn-ghost btn-sm">
                        <Ic.Download /> Descargar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-section-title">Zona de peligro</div>
                <div
                  style={{
                    background: "rgba(239,68,68,0.06)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    borderRadius: 8,
                    padding: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontWeight: 700,
                      color: "var(--admin-error)",
                      fontSize: "0.855rem",
                      marginBottom: 6,
                    }}
                  >
                    <Ic.AlertTriangle /> Eliminar todos los datos de prueba
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--admin-muted)",
                      marginBottom: "1rem",
                    }}
                  >
                    Esta acción elimina todos los datos de muestra (productos,
                    pedidos y clientes ficticios) y no puede deshacerse.
                  </div>
                  <button className="btn btn-danger btn-sm">
                    Eliminar datos de prueba
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        {/* /settings-panel */}
      </div>
      {/* /settings-layout */}
    </div>
  );
};

export default AdminSettings;
