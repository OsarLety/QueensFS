import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import adminAuthService from "../services/adminAuthService";
import {
  AdminUser,
  AdminLoginCredentials,
  AdminRegisterData,
} from "../types/admin.types";

interface AdminAuthContextType {
  admin: AdminUser | null;
  loading: boolean;
  login: (credentials: AdminLoginCredentials) => Promise<void>;
  register: (data: AdminRegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
  error: string | null;
}

export const AdminAuthContext = createContext<AdminAuthContextType | undefined>(
  undefined
);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Leer directamente de localStorage en cada render y al iniciar
  useEffect(() => {
    const checkAuth = () => {
      try {
        const isAuthenticated =
          localStorage.getItem("admin_authenticated") === "true";
        const savedAdmin = localStorage.getItem("fashionstar_admin_user");

        if (isAuthenticated && savedAdmin) {
          setAdmin(JSON.parse(savedAdmin));
        } else {
          setAdmin(null);
        }
      } catch (error) {
        console.error("Error checking auth:", error);
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Escuchar cambios en localStorage (para cuando se cierra sesión en otra pestaña)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const login = async (credentials: AdminLoginCredentials) => {
    try {
      setError(null);
      const ipAddress = "client-ip-" + Math.random();
      const response = await adminAuthService.login(credentials, ipAddress);

      // Guardar datos básicos
      localStorage.setItem(
        "fashionstar_admin_user",
        JSON.stringify(response.admin)
      );
      localStorage.setItem("admin_step1_completed", "true");

      navigate("/admin/verify");
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const register = async (data: AdminRegisterData) => {
    try {
      setError(null);
      const ipAddress = "client-ip-" + Math.random();
      const response = await adminAuthService.register(data, ipAddress);

      localStorage.setItem(
        "fashionstar_admin_user",
        JSON.stringify(response.admin)
      );
      localStorage.setItem("admin_step1_completed", "true");

      navigate("/admin/verify");
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    const token = localStorage.getItem("fashionstar_admin_token");
    const refreshToken = localStorage.getItem("fashionstar_admin_refresh");

    if (token && refreshToken) {
      await adminAuthService.logout(token, refreshToken);
    }

    setAdmin(null);
    localStorage.removeItem("fashionstar_admin_token");
    localStorage.removeItem("fashionstar_admin_refresh");
    localStorage.removeItem("fashionstar_admin_user");
    localStorage.removeItem("admin_authenticated");
    localStorage.removeItem("admin_step1_completed");

    window.location.href = "/";
  };

  const refreshSession = async () => {
    try {
      const refreshToken = localStorage.getItem("fashionstar_admin_refresh");
      if (!refreshToken) throw new Error("No refresh token");

      const { token, refreshToken: newRefreshToken } =
        await adminAuthService.refreshToken(refreshToken);

      localStorage.setItem("fashionstar_admin_token", token);
      localStorage.setItem("fashionstar_admin_refresh", newRefreshToken);
    } catch (err) {
      await logout();
    }
  };

  const hasPermission = (permission: string): boolean => {
    if (!admin) return false;
    return (
      admin.permissions.indexOf("*") !== -1 ||
      admin.permissions.indexOf(permission) !== -1
    );
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        login,
        register,
        logout,
        refreshSession,
        hasPermission,
        error,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};
