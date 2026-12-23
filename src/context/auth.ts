import { createContext } from "react";
import type { Credenciales } from "../types/models";

export interface AuthContextType {
  token: string | null;
  login: (datos: Credenciales) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext =
  createContext<AuthContextType | null>(null);