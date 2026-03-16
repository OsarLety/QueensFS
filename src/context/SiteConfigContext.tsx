/**
 * SiteConfigContext — Fashion Star
 * ─────────────────────────────────────────────────────────────────────────────
 * Fuente global de verdad para toda la configuración de la app.
 *
 * Arquitectura:
 *  1. Los valores se almacenan en este Context (en memoria).
 *  2. Cada vez que cambia "appearance", se llama applyTokensToDom()
 *     que actualiza las CSS variables en document.documentElement.
 *  3. Todos los componentes CSS ya usan var(--gold), var(--cream), etc.
 *     → automáticamente reflejan el cambio sin tocar nada más.
 *  4. "general.storeName" lo consumen Header y Footer vía useGeneralConfig().
 *  5. El botón "Guardar" en AdminSettings persiste a localStorage.
 *
 * CSS Design Tokens expuestos:
 *   --app-primary       color primario (botones CTA, links activos)
 *   --app-primary-dark  variante oscura del primario (hover)
 *   --app-primary-light variante clara / alpha
 *   --app-bg            fondo general de la web
 *   --app-surface       fondo de cards / superficies
 *   --app-text          texto principal
 *   --app-text-muted    texto secundario / descripciones
 *   --app-radius-sm/md/lg/xl  radio de bordes
 *   --app-font-size     tamaño base (html font-size)
 *
 *   Además se sobreescriben las vars nativas del design system para
 *   compatibilidad con el CSS existente:
 *   --gold, --gold-dark, --cream, --white, --obsidian, --gray-700…
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

// ══════════════════════════════════════════════════════════════════════════════
// TYPES
// ══════════════════════════════════════════════════════════════════════════════

export type Language = "es" | "en" | "fr" | "pt";
export type FontSize = "sm" | "md" | "lg";
export type BorderRadius = "sharp" | "normal" | "rounded";
export type FontFamily = "DM Sans" | "Inter" | "Poppins" | "Lato" | "Nunito";

export interface AppearanceConfig {
  /** Botones CTA, links activos, badges */
  colorPrimary: string;
  /** Hover de botones, detalles secundarios */
  colorSecondary: string;
  /** Fondo general de la web (body) */
  colorBg: string;
  /** Fondo de cards / superficies */
  colorCard: string;
  /** Texto principal: títulos, precios, texto importante */
  colorTextPrimary: string;
  /** Texto secundario: subtítulos, descripciones, placeholders */
  colorTextSecondary: string;
  /** Radio de bordes global */
  borderRadius: BorderRadius;
  /** Tamaño base de fuente */
  fontSize: FontSize;
  /** Idioma global */
  language: Language;
  /** Familia tipográfica del cuerpo */
  fontFamily: FontFamily;
}

export interface GeneralConfig {
  storeName: string;
  storeTagline: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  currency: "EUR" | "USD" | "GBP" | "XAF";
}

export interface ShippingConfig {
  freeShipping: boolean;
  freeThreshold: number;
  standardRate: number;
  expressRate: number;
  expressAvailable: boolean;
  internationalShipping: boolean;
}

export interface NotificationConfig {
  newOrder: boolean;
  lowStock: boolean;
  newReview: boolean;
  newMessage: boolean;
  dailyReport: boolean;
  weeklyReport: boolean;
}

export interface SecurityConfig {
  twoFactor: boolean;
  sessionTimeout: number;
  maxLoginAttempts: number;
  requireStrongPassword: boolean;
}

export interface SiteConfig {
  general: GeneralConfig;
  appearance: AppearanceConfig;
  shipping: ShippingConfig;
  notifications: NotificationConfig;
  security: SecurityConfig;
}

// ══════════════════════════════════════════════════════════════════════════════
// DEFAULTS
// ══════════════════════════════════════════════════════════════════════════════

export const DEFAULT_CONFIG: SiteConfig = {
  general: {
    storeName: "Fashion Star",
    storeTagline: "Haute Couture & Style",
    email: "hola@fashionstar.com",
    phone: "+240 222 123 456",
    address: "Malabo, Bioko Norte, Guinea Ecuatorial",
    description:
      "Tu destino premium para moda y accesorios de lujo. Calidad excepcional, entrega rápida y atención personalizada.",
    currency: "EUR",
  },
  appearance: {
    colorPrimary: "#e2b96f", // gold
    colorSecondary: "#c9962a", // gold-dark
    colorBg: "#fdfaf5", // cream
    colorCard: "#ffffff", // white
    colorTextPrimary: "#1c1c1a", // near-black
    colorTextSecondary: "#6b6b5f", // warm gray
    borderRadius: "normal",
    fontSize: "md",
    language: "es",
    fontFamily: "DM Sans",
  },
  shipping: {
    freeShipping: true,
    freeThreshold: 50,
    standardRate: 4.99,
    expressRate: 12.99,
    expressAvailable: true,
    internationalShipping: false,
  },
  notifications: {
    newOrder: true,
    lowStock: true,
    newReview: true,
    newMessage: true,
    dailyReport: false,
    weeklyReport: true,
  },
  security: {
    twoFactor: false,
    sessionTimeout: 60,
    maxLoginAttempts: 5,
    requireStrongPassword: true,
  },
};

// ══════════════════════════════════════════════════════════════════════════════
// DOM TOKEN APPLICATION
// ══════════════════════════════════════════════════════════════════════════════

const FONT_SIZE_PX: Record<FontSize, string> = {
  sm: "14px",
  md: "16px",
  lg: "18px",
};

const RADII: Record<BorderRadius, [string, string, string, string]> = {
  //                      sm      md      lg      xl
  sharp: ["2px", "4px", "6px", "10px"],
  normal: ["4px", "8px", "16px", "24px"],
  rounded: ["8px", "14px", "24px", "32px"],
};

/** Convierte hex a rgba */
function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r + g + b)) return hex;
  return `rgba(${r},${g},${b},${alpha})`;
}

/**
 * Aplica TODOS los design tokens al :root del DOM.
 * Se llama tanto al cargar desde localStorage como en cada cambio de apariencia.
 */
export function applyTokensToDom(
  a: AppearanceConfig,
  storeName: string,
  storeTagline: string
): void {
  const root = document.documentElement;
  const radii = RADII[a.borderRadius];

  // ── Design tokens propios (nuevos, semánticos) ────────────────────────────
  root.style.setProperty("--app-primary", a.colorPrimary);
  root.style.setProperty("--app-primary-dark", a.colorSecondary);
  root.style.setProperty("--app-primary-light", rgba(a.colorPrimary, 0.18));
  root.style.setProperty("--app-bg", a.colorBg);
  root.style.setProperty("--app-surface", a.colorCard);
  root.style.setProperty("--app-text", a.colorTextPrimary);
  root.style.setProperty("--app-text-muted", a.colorTextSecondary);
  root.style.setProperty("--app-radius-sm", radii[0]);
  root.style.setProperty("--app-radius-md", radii[1]);
  root.style.setProperty("--app-radius-lg", radii[2]);
  root.style.setProperty("--app-radius-xl", radii[3]);

  // ── Sobrescribir vars del design system existente (compatibilidad) ─────────
  root.style.setProperty("--gold", a.colorPrimary);
  root.style.setProperty("--gold-light", rgba(a.colorPrimary, 0.65));
  root.style.setProperty("--gold-dark", a.colorSecondary);
  root.style.setProperty("--cream", a.colorBg);
  root.style.setProperty("--champagne", a.colorBg);
  root.style.setProperty("--fog", rgba(a.colorBg, 0.9));
  root.style.setProperty("--white", a.colorCard);
  root.style.setProperty("--obsidian", a.colorTextPrimary);
  root.style.setProperty("--gray-800", a.colorTextPrimary);
  root.style.setProperty("--gray-700", a.colorTextSecondary);
  root.style.setProperty("--gray-600", a.colorTextSecondary);
  root.style.setProperty("--gray-500", rgba(a.colorTextSecondary, 0.75));

  // ── Radios: sobrescribir vars existentes ──────────────────────────────────
  root.style.setProperty("--radius-sm", radii[0]);
  root.style.setProperty("--radius-md", radii[1]);
  root.style.setProperty("--radius-lg", radii[2]);
  root.style.setProperty("--radius-xl", radii[3]);

  // ── Shadow derivada del color primario ────────────────────────────────────
  root.style.setProperty(
    "--shadow-gold",
    `0 4px 20px ${rgba(a.colorPrimary, 0.3)}`
  );

  // ── Tipografía ────────────────────────────────────────────────────────────
  root.style.setProperty(
    "--font-body",
    `"${a.fontFamily}", system-ui, sans-serif`
  );
  document.documentElement.style.fontSize = FONT_SIZE_PX[a.fontSize];

  // ── Body background / text (para que toda la web lo hereda) ──────────────
  document.body.style.background = a.colorBg;
  document.body.style.color = a.colorTextPrimary;

  // ── Tab title ─────────────────────────────────────────────────────────────
  document.title = storeName;
}

// ══════════════════════════════════════════════════════════════════════════════
// CONTEXT
// ══════════════════════════════════════════════════════════════════════════════

interface SiteConfigContextValue {
  config: SiteConfig;
  updateGeneral: (patch: Partial<GeneralConfig>) => void;
  updateAppearance: (patch: Partial<AppearanceConfig>) => void;
  updateShipping: (patch: Partial<ShippingConfig>) => void;
  updateNotifications: (patch: Partial<NotificationConfig>) => void;
  updateSecurity: (patch: Partial<SecurityConfig>) => void;
  /** Persiste la config actual a localStorage */
  saveConfig: () => void;
  initializing: boolean;
}

const SiteConfigContext = createContext<SiteConfigContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "fs_site_config_v2";

// ══════════════════════════════════════════════════════════════════════════════
// PROVIDER
// ══════════════════════════════════════════════════════════════════════════════

export const SiteConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [initializing, setInitializing] = useState(true);
  const hydratedRef = useRef(false);

  // — Carga inicial desde localStorage —
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<SiteConfig>;
        const merged: SiteConfig = {
          general: { ...DEFAULT_CONFIG.general, ...saved.general },
          appearance: { ...DEFAULT_CONFIG.appearance, ...saved.appearance },
          shipping: { ...DEFAULT_CONFIG.shipping, ...saved.shipping },
          notifications: {
            ...DEFAULT_CONFIG.notifications,
            ...saved.notifications,
          },
          security: { ...DEFAULT_CONFIG.security, ...saved.security },
        };
        setConfig(merged);
        applyTokensToDom(
          merged.appearance,
          merged.general.storeName,
          merged.general.storeTagline
        );
        hydratedRef.current = true;
      }
    } catch {
      // localStorage corrupto → usar defaults
    }
    setInitializing(false);
  }, []);

  // — Aplica tokens al DOM en cada cambio de apariencia o nombre —
  useEffect(() => {
    if (initializing && !hydratedRef.current) return;
    applyTokensToDom(
      config.appearance,
      config.general.storeName,
      config.general.storeTagline
    );
  }, [
    config.appearance,
    config.general.storeName,
    config.general.storeTagline,
    initializing,
  ]);

  const updateGeneral = useCallback(
    (patch: Partial<GeneralConfig>) =>
      setConfig((p) => ({ ...p, general: { ...p.general, ...patch } })),
    []
  );

  const updateAppearance = useCallback(
    (patch: Partial<AppearanceConfig>) =>
      setConfig((p) => ({ ...p, appearance: { ...p.appearance, ...patch } })),
    []
  );

  const updateShipping = useCallback(
    (patch: Partial<ShippingConfig>) =>
      setConfig((p) => ({ ...p, shipping: { ...p.shipping, ...patch } })),
    []
  );

  const updateNotifications = useCallback(
    (patch: Partial<NotificationConfig>) =>
      setConfig((p) => ({
        ...p,
        notifications: { ...p.notifications, ...patch },
      })),
    []
  );

  const updateSecurity = useCallback(
    (patch: Partial<SecurityConfig>) =>
      setConfig((p) => ({ ...p, security: { ...p.security, ...patch } })),
    []
  );

  const saveConfig = useCallback(() => {
    setConfig((current) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      return current;
    });
  }, []);

  return (
    <SiteConfigContext.Provider
      value={{
        config,
        updateGeneral,
        updateAppearance,
        updateShipping,
        updateNotifications,
        updateSecurity,
        saveConfig,
        initializing,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// HOOKS PÚBLICOS
// ══════════════════════════════════════════════════════════════════════════════

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx)
    throw new Error("useSiteConfig must be used inside <SiteConfigProvider>");
  return ctx;
}

/** Solo leer la config general */
export function useGeneralConfig(): GeneralConfig {
  return useSiteConfig().config.general;
}

/** Solo leer la apariencia */
export function useAppearance(): AppearanceConfig {
  return useSiteConfig().config.appearance;
}
