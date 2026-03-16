import {
  AdminUser,
  AdminLoginCredentials,
  AdminRegisterData,
  AdminAuthResponse,
  AdminLoginAttempt,
  AdminSession,
} from "../types/admin.types";

// Configuración de seguridad
const SECURITY_CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCK_TIME: 15 * 60 * 1000, // 15 minutos
  SESSION_DURATION: 8 * 60 * 60 * 1000, // 8 horas
  REFRESH_TOKEN_DURATION: 7 * 24 * 60 * 60 * 1000, // 7 días
  REQUIRED_ADMIN_CODE: true,
  RATE_LIMIT_WINDOW: 60 * 1000, // 1 minuto
  RATE_LIMIT_MAX_REQUESTS: 10,
};

class AdminAuthService {
  private admins: Map<string, AdminUser & { password: string }> = new Map();
  private loginAttempts: Map<string, AdminLoginAttempt> = new Map();
  private rateLimiter: Map<string, number[]> = new Map();
  private sessions: Map<string, AdminSession> = new Map();
  private refreshTokens: Map<string, { adminId: string; expires: number }> =
    new Map();

  // Códigos de invitación válidos
  private validAdminCodes: string[] = [
    "ADMIN2026",
    "SUPER2026",
    "FASHION_ADMIN",
  ];

  constructor() {
    this.loadFromStorage();
    this.createSuperAdmin();
  }

  private loadFromStorage() {
    try {
      const savedAdmins = localStorage.getItem("fashionstar_admins");
      if (savedAdmins) {
        const adminsArray = JSON.parse(savedAdmins);
        for (let i = 0; i < adminsArray.length; i++) {
          const admin = adminsArray[i];
          this.admins.set(admin.email, admin);
        }
      }
    } catch (error) {
      console.error("Error loading admins:", error);
    }
  }

  private saveToStorage() {
    try {
      const adminsArray = Array.from(this.admins.values());
      localStorage.setItem("fashionstar_admins", JSON.stringify(adminsArray));
    } catch (error) {
      console.error("Error saving admins:", error);
    }
  }

  private createSuperAdmin() {
    if (!this.admins.has("admin@fashionstar.com")) {
      const superAdmin = {
        id: "superadmin-001",
        name: "Super Admin",
        email: "admin@fashionstar.com",
        password: this.hashPassword("Admin123!"),
        role: "super_admin" as const,
        permissions: ["*"],
        createdAt: new Date().toISOString(),
      };
      this.admins.set(superAdmin.email, superAdmin);
      this.saveToStorage();
    }
  }

  private checkRateLimit(ipAddress: string): boolean {
    const now = Date.now();
    const requests = this.rateLimiter.get(ipAddress) || [];

    // Filtrar requests recientes
    const recentRequests = [];
    for (let i = 0; i < requests.length; i++) {
      if (now - requests[i] < SECURITY_CONFIG.RATE_LIMIT_WINDOW) {
        recentRequests.push(requests[i]);
      }
    }

    if (recentRequests.length >= SECURITY_CONFIG.RATE_LIMIT_MAX_REQUESTS) {
      return false;
    }

    recentRequests.push(now);
    this.rateLimiter.set(ipAddress, recentRequests);
    return true;
  }

  private isAccountLocked(email: string): {
    locked: boolean;
    remainingTime?: number;
  } {
    const attempt = this.loginAttempts.get(email);
    if (!attempt || !attempt.lockedUntil) {
      return { locked: false };
    }

    const now = Date.now();
    if (now < attempt.lockedUntil) {
      const remainingTime = Math.ceil((attempt.lockedUntil - now) / 1000 / 60);
      return { locked: true, remainingTime };
    }

    this.loginAttempts.delete(email);
    return { locked: false };
  }

  private recordFailedAttempt(email: string): {
    locked: boolean;
    remainingTime?: number;
  } {
    const now = Date.now();
    const attempt = this.loginAttempts.get(email) || {
      email,
      attempts: 0,
      lastAttempt: now,
    };

    if (now - attempt.lastAttempt > SECURITY_CONFIG.LOCK_TIME) {
      attempt.attempts = 1;
    } else {
      attempt.attempts += 1;
    }

    attempt.lastAttempt = now;

    if (attempt.attempts >= SECURITY_CONFIG.MAX_LOGIN_ATTEMPTS) {
      attempt.lockedUntil = now + SECURITY_CONFIG.LOCK_TIME;
      this.loginAttempts.set(email, attempt);
      return { locked: true, remainingTime: 15 };
    }

    this.loginAttempts.set(email, attempt);
    return { locked: false };
  }

  async login(
    credentials: AdminLoginCredentials,
    ipAddress?: string
  ): Promise<AdminAuthResponse> {
    if (ipAddress && !this.checkRateLimit(ipAddress)) {
      throw new Error("Demasiadas solicitudes. Intenta más tarde.");
    }

    const { locked, remainingTime } = this.isAccountLocked(credentials.email);
    if (locked) {
      throw new Error(`Cuenta bloqueada. Intenta en ${remainingTime} minutos`);
    }

    const admin = this.admins.get(credentials.email);
    if (!admin) {
      this.recordFailedAttempt(credentials.email);
      throw new Error("Credenciales inválidas");
    }

    if (this.hashPassword(credentials.password) !== admin.password) {
      const attemptResult = this.recordFailedAttempt(credentials.email);
      if (attemptResult.locked) {
        throw new Error(
          `Demasiados intentos. Cuenta bloqueada por ${attemptResult.remainingTime} minutos`
        );
      }
      throw new Error("Credenciales inválidas");
    }

    this.loginAttempts.delete(credentials.email);

    admin.lastLogin = new Date().toISOString();
    this.saveToStorage();

    const { password, ...adminWithoutPassword } = admin;
    const token = this.generateToken(adminWithoutPassword);
    const refreshToken = this.generateRefreshToken();
    const expiresAt = Date.now() + SECURITY_CONFIG.SESSION_DURATION;

    this.sessions.set(token, {
      token,
      refreshToken,
      expiresAt,
    });

    this.refreshTokens.set(refreshToken, {
      adminId: admin.id,
      expires: Date.now() + SECURITY_CONFIG.REFRESH_TOKEN_DURATION,
    });

    return {
      admin: adminWithoutPassword,
      token,
      refreshToken,
    };
  }

  async register(
    data: AdminRegisterData,
    ipAddress?: string
  ): Promise<AdminAuthResponse> {
    if (ipAddress && !this.checkRateLimit(ipAddress)) {
      throw new Error("Demasiadas solicitudes. Intenta más tarde.");
    }

    if (data.password !== data.confirmPassword) {
      throw new Error("Las contraseñas no coinciden");
    }

    // Verificar código de administrador sin usar includes
    let isValidCode = false;
    if (SECURITY_CONFIG.REQUIRED_ADMIN_CODE && data.adminCode) {
      for (let i = 0; i < this.validAdminCodes.length; i++) {
        if (this.validAdminCodes[i] === data.adminCode) {
          isValidCode = true;
          break;
        }
      }
      if (!isValidCode) {
        throw new Error("Código de administrador inválido");
      }
    }

    if (this.admins.has(data.email)) {
      throw new Error("El email ya está registrado");
    }

    this.validatePasswordStrength(data.password);

    const newAdmin: AdminUser & { password: string } = {
      id: this.generateId(),
      name: data.name,
      email: data.email,
      password: this.hashPassword(data.password),
      role: "viewer",
      permissions: ["view_dashboard", "view_products"],
      createdAt: new Date().toISOString(),
    };

    this.admins.set(data.email, newAdmin);
    this.saveToStorage();

    const { password, ...adminWithoutPassword } = newAdmin;

    const token = this.generateToken(adminWithoutPassword);
    const refreshToken = this.generateRefreshToken();
    const expiresAt = Date.now() + SECURITY_CONFIG.SESSION_DURATION;

    this.sessions.set(token, {
      token,
      refreshToken,
      expiresAt,
    });

    this.refreshTokens.set(refreshToken, {
      adminId: newAdmin.id,
      expires: Date.now() + SECURITY_CONFIG.REFRESH_TOKEN_DURATION,
    });

    return {
      admin: adminWithoutPassword,
      token,
      refreshToken,
    };
  }

  async refreshToken(
    refreshToken: string
  ): Promise<{ token: string; refreshToken: string }> {
    const tokenData = this.refreshTokens.get(refreshToken);

    if (!tokenData || tokenData.expires < Date.now()) {
      this.refreshTokens.delete(refreshToken);
      throw new Error("Token de refresco inválido");
    }

    // Buscar admin sin usar find
    let admin = null;
    const admins = Array.from(this.admins.values());
    for (let i = 0; i < admins.length; i++) {
      if (admins[i].id === tokenData.adminId) {
        admin = admins[i];
        break;
      }
    }

    if (!admin) {
      throw new Error("Administrador no encontrado");
    }

    const { password, ...adminWithoutPassword } = admin;
    const newToken = this.generateToken(adminWithoutPassword);
    const newRefreshToken = this.generateRefreshToken();
    const expiresAt = Date.now() + SECURITY_CONFIG.SESSION_DURATION;

    this.sessions.delete(newToken);
    this.refreshTokens.delete(refreshToken);

    this.sessions.set(newToken, {
      token: newToken,
      refreshToken: newRefreshToken,
      expiresAt,
    });

    this.refreshTokens.set(newRefreshToken, {
      adminId: admin.id,
      expires: Date.now() + SECURITY_CONFIG.REFRESH_TOKEN_DURATION,
    });

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  }

  verifyToken(token: string): AdminUser | null {
    try {
      const payload = atob(token.split(".")[1]);
      const data = JSON.parse(payload);

      // Check expiry
      if (data.exp < Date.now()) return null;

      const { exp, ...adminData } = data;
      return adminData as AdminUser;
    } catch {
      return null;
    }
  }

  async logout(token: string, refreshToken: string): Promise<void> {
    this.sessions.delete(token);
    this.refreshTokens.delete(refreshToken);
  }

  private validatePasswordStrength(password: string): void {
    if (password.length < 8) {
      throw new Error("La contraseña debe tener al menos 8 caracteres");
    }

    if (!/[A-Z]/.test(password)) {
      throw new Error("La contraseña debe tener al menos una mayúscula");
    }

    if (!/[a-z]/.test(password)) {
      throw new Error("La contraseña debe tener al menos una minúscula");
    }

    if (!/[0-9]/.test(password)) {
      throw new Error("La contraseña debe tener al menos un número");
    }

    if (!/[!@#$%^&*]/.test(password)) {
      throw new Error(
        "La contraseña debe tener al menos un carácter especial (!@#$%^&*)"
      );
    }
  }

  private hashPassword(password: string): string {
    return btoa(password);
  }

  private generateId(): string {
    return (
      Date.now().toString(36) +
      Math.random().toString(36).substr(2) +
      Math.random().toString(36).substr(2)
    );
  }

  private generateToken(admin: Omit<AdminUser, "password">): string {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(
      JSON.stringify({
        ...admin,
        exp: Date.now() + SECURITY_CONFIG.SESSION_DURATION,
      })
    );
    const signature = btoa("secret" + payload);
    return `${header}.${payload}.${signature}`;
  }

  private generateRefreshToken(): string {
    return this.generateId() + this.generateId() + this.generateId();
  }

  getCurrentAdmin(): AdminUser | null {
    const token = localStorage.getItem("fashionstar_admin_token");
    if (!token) return null;

    return this.verifyToken(token);
  }
}

export default new AdminAuthService();
