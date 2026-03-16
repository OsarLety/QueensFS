// src/services/authService.ts
import {
  User,
  LoginCredentials,
  RegisterData,
  AuthResponse,
  LoginAttempt,
} from "../types/auth.types";

// Simulación de base de datos local
class AuthService {
  private users: Map<string, User & { password: string }> = new Map();
  private loginAttempts: Map<string, LoginAttempt> = new Map();
  private resetTokens: Map<string, { token: string; expires: number }> =
    new Map();

  private readonly LOCK_TIME = 60 * 1000; // 1 minuto
  private readonly MAX_ATTEMPTS = 3;

  constructor() {
    this.loadFromStorage();
    // Crear usuario de prueba si no existe
    this.createTestUser();
  }

  private loadFromStorage() {
    try {
      const savedUsers = localStorage.getItem("fashionstar_users");
      if (savedUsers) {
        const usersArray = JSON.parse(savedUsers);
        usersArray.forEach((user: any) => {
          this.users.set(user.email, user);
        });
        console.log("Usuarios cargados:", this.users.size);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  }

  private saveToStorage() {
    try {
      const usersArray = Array.from(this.users.values());
      localStorage.setItem("fashionstar_users", JSON.stringify(usersArray));
      console.log("Usuarios guardados:", usersArray.length);
    } catch (error) {
      console.error("Error saving users:", error);
    }
  }

  private createTestUser() {
    if (!this.users.has("test@email.com")) {
      const testUser = {
        id: this.generateId(),
        name: "Usuario Test",
        email: "test@email.com",
        password: this.hashPassword("Test123!"),
        createdAt: new Date().toISOString(),
      };
      this.users.set(testUser.email, testUser);
      this.saveToStorage();
      console.log("Usuario de prueba creado");
    }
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
      const remainingTime = Math.ceil((attempt.lockedUntil - now) / 1000);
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

    if (now - attempt.lastAttempt > this.LOCK_TIME) {
      attempt.attempts = 1;
    } else {
      attempt.attempts += 1;
    }

    attempt.lastAttempt = now;

    if (attempt.attempts >= this.MAX_ATTEMPTS) {
      attempt.lockedUntil = now + this.LOCK_TIME;
      this.loginAttempts.set(email, attempt);
      return { locked: true, remainingTime: 60 };
    }

    this.loginAttempts.set(email, attempt);
    return { locked: false };
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    console.log("Registrando usuario:", data.email);

    if (data.password !== data.confirmPassword) {
      throw new Error("Las contraseñas no coinciden");
    }

    if (this.users.has(data.email)) {
      throw new Error("El email ya está registrado");
    }

    this.validatePasswordStrength(data.password);

    const newUser: User & { password: string } = {
      id: this.generateId(),
      name: data.name,
      email: data.email,
      password: this.hashPassword(data.password),
      createdAt: new Date().toISOString(),
    };

    this.users.set(data.email, newUser);
    this.saveToStorage();

    const { password, ...userWithoutPassword } = newUser;

    return {
      user: userWithoutPassword,
      token: this.generateToken(userWithoutPassword),
    };
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    console.log("Intentando login:", credentials.email);

    const { locked, remainingTime } = this.isAccountLocked(credentials.email);
    if (locked) {
      throw new Error(`Demasiados intentos. Espera ${remainingTime} segundos`);
    }

    const user = this.users.get(credentials.email);
    if (!user) {
      console.log("Usuario no encontrado:", credentials.email);
      this.recordFailedAttempt(credentials.email);
      throw new Error("Email o contraseña incorrectos");
    }

    if (this.hashPassword(credentials.password) !== user.password) {
      console.log("Contraseña incorrecta");
      const attemptResult = this.recordFailedAttempt(credentials.email);
      if (attemptResult.locked) {
        throw new Error(`Demasiados intentos. Espera 60 segundos`);
      }
      throw new Error("Email o contraseña incorrectos");
    }

    this.loginAttempts.delete(credentials.email);

    user.lastLogin = new Date().toISOString();
    this.saveToStorage();

    const { password, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token: this.generateToken(userWithoutPassword),
    };
  }

  async logout(): Promise<void> {
    localStorage.removeItem("fashionstar_token");
    localStorage.removeItem("fashionstar_user");
  }

  async requestPasswordReset(email: string): Promise<void> {
    const user = this.users.get(email);
    if (!user) return;

    const token = this.generateRandomToken();
    const expires = Date.now() + 60 * 60 * 1000;

    this.resetTokens.set(email, { token, expires });
    localStorage.setItem(`reset_${email}`, token);
  }

  async confirmPasswordReset(
    email: string,
    token: string,
    newPassword: string
  ): Promise<void> {
    const resetData = this.resetTokens.get(email);

    if (
      !resetData ||
      resetData.token !== token ||
      Date.now() > resetData.expires
    ) {
      throw new Error("Token inválido o expirado");
    }

    this.validatePasswordStrength(newPassword);

    const user = this.users.get(email);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    user.password = this.hashPassword(newPassword);
    this.saveToStorage();

    this.resetTokens.delete(email);
    this.loginAttempts.delete(email);
    localStorage.removeItem(`reset_${email}`);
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
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private generateToken(user: Omit<User, "password">): string {
    return btoa(
      JSON.stringify({ ...user, exp: Date.now() + 24 * 60 * 60 * 1000 })
    );
  }

  private generateRandomToken(): string {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }

  verifyToken(token: string): User | null {
    try {
      const data = JSON.parse(atob(token));
      if (data.exp < Date.now()) {
        return null;
      }
      const { exp, ...user } = data;
      return user;
    } catch {
      return null;
    }
  }

  getCurrentUser(): User | null {
    const token = localStorage.getItem("fashionstar_token");
    if (!token) return null;
    return this.verifyToken(token);
  }
}

export default new AuthService();
