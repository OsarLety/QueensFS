export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin" | "editor" | "viewer";
  permissions: string[];
  lastLogin?: string;
  createdAt: string;
  avatar?: string;
}

export interface AdminLoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AdminRegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  adminCode?: string;
}

export interface AdminAuthResponse {
  admin: AdminUser;
  token: string;
  refreshToken: string;
}

export interface AdminLoginAttempt {
  email: string;
  attempts: number;
  lastAttempt: number;
  lockedUntil?: number;
  ipAddress?: string;
}

export interface AdminSession {
  token: string;
  refreshToken: string;
  expiresAt: number;
}
