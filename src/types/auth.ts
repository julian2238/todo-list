// Auth-related interfaces
export interface User {
  id: string;
  document: string;
  fullName: string;
  email: string;
  password?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  document: string;
  fullName: string;
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
  loginAsync: (email: string, password: string) => Promise<User>;
  logoutAsync: () => Promise<void>;
  initializeAuth: () => void;
}
