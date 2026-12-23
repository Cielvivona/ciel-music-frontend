import { useState } from "react";
import type { ReactNode } from "react";
import { apiRequest } from "../services/api";
import { AuthContext } from "./auth";

import type {
  Credenciales,
  LoginResponse
} from "../types/models";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children
}: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );

  async function login(datos: Credenciales) {
    const respuesta = await apiRequest<LoginResponse>(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify(datos)
      }
    );

    localStorage.setItem("token", respuesta.token);
    setToken(respuesta.token);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{
      token,
      login,
      logout,
      isAuthenticated: Boolean(token)
    }}>
      {children}
    </AuthContext.Provider>
  );
}