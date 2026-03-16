import React, { useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserMenu.css";

const Icons = {
  User: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  ShoppingBag: () => (
    <svg
      width="18"
      height="18"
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
  Heart: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Settings: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H5.78a1.65 1.65 0 0 0-1.51 1 1.65 1.65 0 0 0 .33 1.82l.06.06A10 10 0 0 0 12 17.66a10 10 0 0 0 6.28-2.28l.06-.06z" />
      <path d="M16.5 7.5L19 5" />
      <path d="M7.5 7.5L5 5" />
    </svg>
  ),
  Package: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.79 0l-8-4a2 2 0 0 1-1.11-1.79V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z" />
      <polyline points="2.32 6.16 12 11 21.68 6.16" />
      <line x1="12" y1="22.76" x2="12" y2="11" />
    </svg>
  ),
  Dashboard: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="3" width="7" height="9" />
      <rect x="14" y="3" width="7" height="5" />
      <rect x="14" y="12" width="7" height="9" />
      <rect x="3" y="16" width="7" height="5" />
    </svg>
  ),
  Logout: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
};

interface UserMenuProps {
  user: any;
  onClose: () => void;
  onLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ user, onClose, onLogout }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const handleNavigation = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <div className="user-menu-header">
        <div className="user-avatar">
          <Icons.User />
        </div>
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-role">
            {user.role === "admin" ? "Administrador" : "Cliente"}
          </span>
        </div>
      </div>

      <div className="user-menu-items">
        <button
          className="menu-item"
          onClick={() => handleNavigation("/orders")}
        >
          <Icons.Package />
          <span>Mis Pedidos</span>
        </button>
        <button
          className="menu-item"
          onClick={() => handleNavigation("/favorites")}
        >
          <Icons.Heart />
          <span>Favoritos</span>
        </button>
        <button
          className="menu-item"
          onClick={() => handleNavigation("/purchases")}
        >
          <Icons.ShoppingBag />
          <span>Compras</span>
        </button>
        <button
          className="menu-item"
          onClick={() => handleNavigation("/settings")}
        >
          <Icons.Settings />
          <span>Configuración</span>
        </button>

        {user.role === "admin" && (
          <>
            <div className="menu-divider"></div>
            <button
              className="menu-item admin"
              onClick={() => handleNavigation("/admin/dashboard")}
            >
              <Icons.Dashboard />
              <span>Panel de control</span>
            </button>
          </>
        )}

        <div className="menu-divider"></div>
        <button className="menu-item logout" onClick={onLogout}>
          <Icons.Logout />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
