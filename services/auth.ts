// Authentication Service - Frontend only
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types';

const AUTH_TOKEN_KEY = '@cleanify_auth_token';
const USER_KEY = '@cleanify_user';

class AuthService {
  private currentUser: User | null = null;
  private token: string | null = null;

  async initialize(): Promise<void> {
    try {
      const [user, token] = await Promise.all([
        AsyncStorage.getItem(USER_KEY),
        AsyncStorage.getItem(AUTH_TOKEN_KEY),
      ]);

      if (user) this.currentUser = JSON.parse(user);
      if (token) this.token = token;
    } catch (error) {
      console.error('Failed to initialize auth:', error);
    }
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      // Frontend only - in production validate with backend
      // For now, accept any email/password and create mock user
      const user: User = {
        id: 'user-1',
        email,
        firstName: 'Brenda',
        lastName: 'Parker',
        phone: '(555) 123-4567',
        role: 'owner',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const token = `mock-token-${Date.now()}-${Math.random()}`;

      // Store in local storage
      await Promise.all([
        AsyncStorage.setItem(USER_KEY, JSON.stringify(user)),
        AsyncStorage.setItem(AUTH_TOKEN_KEY, token),
      ]);

      this.currentUser = user;
      this.token = token;

      return { user, token };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Login failed');
    }
  }

  async register(
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    password: string,
    role: string = 'owner'
  ): Promise<{ user: User; token: string }> {
    try {
      // Frontend only - just store the user
      const user: User = {
        id: `user-${Date.now()}`,
        firstName,
        lastName,
        email,
        phone,
        role: role as any,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const token = `mock-token-${Date.now()}-${Math.random()}`;

      // Store in local storage
      await Promise.all([
        AsyncStorage.setItem(USER_KEY, JSON.stringify(user)),
        AsyncStorage.setItem(AUTH_TOKEN_KEY, token),
      ]);

      this.currentUser = user;
      this.token = token;

      return { user, token };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Registration failed');
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear local storage and state
      await Promise.all([
        AsyncStorage.removeItem(USER_KEY),
        AsyncStorage.removeItem(AUTH_TOKEN_KEY),
      ]);

      this.currentUser = null;
      this.token = null;
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null && this.token !== null;
  }

  hasRole(role: string): boolean {
    return this.currentUser?.role === role;
  }

  hasAnyRole(roles: string[]): boolean {
    return this.currentUser ? roles.includes(this.currentUser.role) : false;
  }
}

export const authService = new AuthService();
