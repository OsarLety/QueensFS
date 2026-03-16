import React from "react";
import { useNavigate } from "react-router-dom";

const I = {
  Menu: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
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
};

interface Props {
  title: string;
  onMenuToggle: () => void;
  isMobile: boolean;
}

const AdminHeader: React.FC<Props> = ({ title, onMenuToggle, isMobile }) => {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const formatted = today.charAt(0).toUpperCase() + today.slice(1);

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        {isMobile && (
          <button className="mobile-menu-btn" onClick={onMenuToggle}>
            <I.Menu />
          </button>
        )}
        <div>
          <div className="admin-header-title">{title}</div>
          <div className="admin-header-date">{formatted}</div>
        </div>
      </div>

      <div className="admin-header-right">
        {/* Notificaciones */}
        <button className="admin-header-btn" title="Notificaciones">
          <I.Bell />
          <span className="notif-dot" />
        </button>

        {/* Ir a la tienda */}
        <button
          className="admin-header-btn"
          title="Ver tienda"
          onClick={() => navigate("/")}
        >
          <I.Store />
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
