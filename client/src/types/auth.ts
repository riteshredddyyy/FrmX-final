export type UserRole = "admin" | "farmer" | "buyer";
export type BuyerType = "retail" | "bulk";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  buyerType?: BuyerType; // Optional: defaults to "retail" on backend
  token: string;
  expiresAt?: number;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
  isTokenExpired: () => boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  name: string;
  role: UserRole;
  buyerType?: BuyerType;
  token: string;
  expiresAt?: number;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  buyerType?: BuyerType; // Optional for signup
}
