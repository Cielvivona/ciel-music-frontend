import { useState } from "react";
import { apiRequest } from "../services/api";
import { AuthContext } from "./auth";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  async function login(datos) {
    const respuesta = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(datos)
    });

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