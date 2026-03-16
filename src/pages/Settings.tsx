import React, { useState, useRef, useEffect } from "react";
import { IcCamera, IcCheck } from "../components/Icons";
import "./UserPages.css";

type Tab = "profile" | "security" | "notifications" | "address";

const STORAGE_KEY = "fashionstar_settings";

const defaultProfile = {
  name: "",
  surname: "",
  email: "",
  phone: "",
  birthdate: "",
  photo: "",
  address: "",
  city: "",
  region: "",
  country: "Guinea Ecuatorial",
  postal: "",
};

const Settings: React.FC = () => {
  const [tab, setTab] = useState<Tab>("profile");
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState(defaultProfile);
  const [notifs, setNotifs] = useState({
    news: false,
    offers: false,
    orders: true,
    newsletter: false,
    cart: true,
  });
  const photoRef = useRef<HTMLInputElement>(null);

  // Cargar datos guardados al montar
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      if (data.profile) setProfile(data.profile);
      if (data.notifs) setNotifs(data.notifs);
    }
  }, []);

  const saveAll = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, notifs }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleProfile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) =>
      setProfile((prev) => ({ ...prev, photo: ev.target?.result as string }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAll();
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "profile", label: "Perfil" },
    { key: "security", label: "Seguridad" },
    { key: "notifications", label: "Notificaciones" },
    { key: "address", label: "Dirección" },
  ];

  return (
    <div className="upage">
      <div className="upage-inner">
        <div className="upage-header">
          <span className="upage-eyebrow">Mi cuenta</span>
          <h1 className="upage-title">Ajustes de Cuenta</h1>
          <p className="upage-sub">Gestiona tu perfil y preferencias</p>
        </div>

        <div className="settings-tabs">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`settings-tab${tab === t.key ? " active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="settings-body">
          {/* PERFIL */}
          {tab === "profile" && (
            <form className="settings-form" onSubmit={handleSubmit}>
              {/* Foto */}
              <div className="settings-avatar-row">
                <div
                  className="settings-avatar"
                  onClick={() => photoRef.current?.click()}
                  style={{
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt="Foto"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  ) : (
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="rgba(184,151,58,0.8)"
                      strokeWidth="1.2"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="settings-avatar-name">Foto de perfil</p>
                  <button
                    type="button"
                    className="upage-btn-secondary sm"
                    onClick={() => photoRef.current?.click()}
                  >
                    <IcCamera size={14} strokeWidth={1.6} /> Cambiar foto
                  </button>
                  <input
                    ref={photoRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handlePhoto}
                  />
                  {profile.photo && (
                    <button
                      type="button"
                      className="upage-btn-secondary sm"
                      style={{ marginLeft: "0.5rem" }}
                      onClick={() =>
                        setProfile((prev) => ({ ...prev, photo: "" }))
                      }
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              </div>

              <div className="settings-grid">
                <div className="settings-field">
                  <label>Nombre</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfile}
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="settings-field">
                  <label>Apellidos</label>
                  <input
                    type="text"
                    name="surname"
                    value={profile.surname}
                    onChange={handleProfile}
                    placeholder="Tus apellidos"
                  />
                </div>
                <div className="settings-field full">
                  <label>Correo electrónico</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfile}
                    placeholder="tu@email.com"
                  />
                </div>
                <div className="settings-field">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfile}
                    placeholder="+240 ..."
                  />
                </div>
                <div className="settings-field">
                  <label>Fecha de nacimiento</label>
                  <input
                    type="date"
                    name="birthdate"
                    value={profile.birthdate}
                    onChange={handleProfile}
                  />
                </div>
              </div>

              <div className="settings-actions">
                {saved && (
                  <span className="settings-saved">
                    <IcCheck size={14} strokeWidth={2} /> Cambios guardados
                  </span>
                )}
                <button type="submit" className="upage-btn-primary">
                  Guardar cambios
                </button>
              </div>
            </form>
          )}

          {/* SEGURIDAD */}
          {tab === "security" && (
            <form className="settings-form" onSubmit={handleSubmit}>
              <div className="settings-section-title">Cambiar contraseña</div>
              <div className="settings-grid">
                <div className="settings-field full">
                  <label>Contraseña actual</label>
                  <input type="password" placeholder="••••••••" />
                </div>
                <div className="settings-field">
                  <label>Nueva contraseña</label>
                  <input type="password" placeholder="••••••••" />
                </div>
                <div className="settings-field">
                  <label>Confirmar nueva contraseña</label>
                  <input type="password" placeholder="••••••••" />
                </div>
              </div>
              <div
                className="settings-section-title"
                style={{ marginTop: "2rem" }}
              >
                Verificación en dos pasos
              </div>
              <div className="settings-toggle-row">
                <div>
                  <p className="toggle-title">Autenticación por SMS</p>
                  <p className="toggle-sub">
                    Recibe un código al teléfono registrado
                  </p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-track">
                    <span className="toggle-thumb" />
                  </span>
                </label>
              </div>
              <div className="settings-actions">
                {saved && (
                  <span className="settings-saved">
                    <IcCheck size={14} strokeWidth={2} /> Contraseña actualizada
                  </span>
                )}
                <button type="submit" className="upage-btn-primary">
                  Actualizar contraseña
                </button>
              </div>
            </form>
          )}

          {/* NOTIFICACIONES */}
          {tab === "notifications" && (
            <form className="settings-form" onSubmit={handleSubmit}>
              {(
                [
                  {
                    key: "news",
                    title: "Novedades y colecciones",
                    sub: "Nuevos productos y tendencias",
                  },
                  {
                    key: "offers",
                    title: "Ofertas exclusivas",
                    sub: "Descuentos y promociones",
                  },
                  {
                    key: "orders",
                    title: "Estado de mis pedidos",
                    sub: "Actualizaciones de envíos",
                  },
                  {
                    key: "newsletter",
                    title: "Newsletter editorial",
                    sub: "Contenido de moda e inspiración",
                  },
                  {
                    key: "cart",
                    title: "Recordatorios de carrito",
                    sub: "Artículos sin completar la compra",
                  },
                ] as { key: keyof typeof notifs; title: string; sub: string }[]
              ).map((n) => (
                <div key={n.key} className="settings-toggle-row">
                  <div>
                    <p className="toggle-title">{n.title}</p>
                    <p className="toggle-sub">{n.sub}</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifs[n.key]}
                      onChange={(e) =>
                        setNotifs((prev) => ({
                          ...prev,
                          [n.key]: e.target.checked,
                        }))
                      }
                    />
                    <span className="toggle-track">
                      <span className="toggle-thumb" />
                    </span>
                  </label>
                </div>
              ))}
              <div className="settings-actions">
                {saved && (
                  <span className="settings-saved">
                    <IcCheck size={14} strokeWidth={2} /> Preferencias guardadas
                  </span>
                )}
                <button type="submit" className="upage-btn-primary">
                  Guardar preferencias
                </button>
              </div>
            </form>
          )}

          {/* DIRECCIÓN */}
          {tab === "address" && (
            <form className="settings-form" onSubmit={handleSubmit}>
              <div className="settings-section-title">Dirección principal</div>
              <div className="settings-grid">
                <div className="settings-field full">
                  <label>Dirección</label>
                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleProfile}
                    placeholder="Calle y número"
                  />
                </div>
                <div className="settings-field">
                  <label>Ciudad</label>
                  <input
                    type="text"
                    name="city"
                    value={profile.city}
                    onChange={handleProfile}
                    placeholder="Ciudad"
                  />
                </div>
                <div className="settings-field">
                  <label>Región / Provincia</label>
                  <input
                    type="text"
                    name="region"
                    value={profile.region}
                    onChange={handleProfile}
                    placeholder="Región"
                  />
                </div>
                <div className="settings-field">
                  <label>País</label>
                  <input
                    type="text"
                    name="country"
                    value={profile.country}
                    onChange={handleProfile}
                    placeholder="País"
                  />
                </div>
                <div className="settings-field">
                  <label>Código postal</label>
                  <input
                    type="text"
                    name="postal"
                    value={profile.postal}
                    onChange={handleProfile}
                    placeholder="Código postal"
                  />
                </div>
              </div>
              <div className="settings-actions">
                {saved && (
                  <span className="settings-saved">
                    <IcCheck size={14} strokeWidth={2} /> Dirección guardada
                  </span>
                )}
                <button type="submit" className="upage-btn-primary">
                  Guardar dirección
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
