export interface LoginFormValues {
  email: string;
  password: string;
  username: string;
}

export interface LoginFormErrors {
  email?: string;
  password?: string;
  username?: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
}
