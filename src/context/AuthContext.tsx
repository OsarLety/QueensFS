import React, { createContext, useState, useEffect, useContext } from "react";
import { User, LoginCredentials, RegisterData } from "../types/auth.types";

// ── Credenciales del administrador ──────────────────────────────────────────
const ADMIN_EMAIL = "admin@fashionstar.com";
const ADMIN_PASSWORD = "FashionAdmin2026!";
// ────────────────────────────────────────────────────────────────────────────

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  error: string | null;
  requestPasswordReset: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Utilidades simples de persistencia
const TOKEN_KEY = "fs_token";
const USER_KEY = "fs_user";

function saveSession(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, btoa(user.email + "_" + Date.now()));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    if (!raw || !token) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

// Usuarios registrados (persistidos en localStorage)
function getUsers(): Array<User & { password: string }> {
  try {
    const raw = localStorage.getItem("fs_users");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: Array<User & { password: string }>) {
  localStorage.setItem("fs_users", JSON.stringify(users));
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setUser(loadSession());
    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setError(null);

    // ── Comprobación admin ───────────────────────────────────────────────
    if (
      credentials.email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      credentials.password === ADMIN_PASSWORD
    ) {
      const adminUser: User = {
        id: "admin-001",
        name: "Administrador",
        email: ADMIN_EMAIL,
        role: "admin",
        createdAt: "2024-01-01T00:00:00.000Z",
      };
      saveSession(adminUser);
      setUser(adminUser);
      return;
    }

    // ── Comprobación usuario normal ──────────────────────────────────────
    const users = getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === credentials.email.trim().toLowerCase()
    );

    if (!found) {
      const err = "Email o contraseña incorrectos";
      setError(err);
      throw new Error(err);
    }

    if (found.password !== btoa(credentials.password)) {
      const err = "Email o contraseña incorrectos";
      setError(err);
      throw new Error(err);
    }

    const { password, ...userWithoutPassword } = found;
    saveSession(userWithoutPassword);
    setUser(userWithoutPassword);
  };

  const register = async (data: RegisterData) => {
    setError(null);

    if (data.password !== data.confirmPassword) {
      const err = "Las contraseñas no coinciden";
      setError(err);
      throw new Error(err);
    }

    if (data.password.length < 6) {
      const err = "La contraseña debe tener al menos 6 caracteres";
      setError(err);
      throw new Error(err);
    }

    const users = getUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === data.email.trim().toLowerCase()
    );

    if (exists) {
      const err = "Este email ya está registrado";
      setError(err);
      throw new Error(err);
    }

    const newUser: User & { password: string } = {
      id: Date.now().toString(36),
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: btoa(data.password),
      role: "user",
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const { password, ...userWithoutPassword } = newUser;
    saveSession(userWithoutPassword);
    setUser(userWithoutPassword);
  };

  const logout = () => {
    clearSession();
    setUser(null);
    setError(null);
  };

  const requestPasswordReset = async (email: string) => {
    setError(null);
    const users = getUsers();
    const found = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      const err = "No existe ninguna cuenta con ese email";
      setError(err);
      throw new Error(err);
    }
    // Simulación: en producción aquí se enviaría el email
    return Promise.resolve();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        error,
        requestPasswordReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};
