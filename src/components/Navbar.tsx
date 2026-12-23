
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav>
      <NavLink to="/">Ciel Music</NavLink>
      {" | "}
      <NavLink to="/artistas">Artistas</NavLink>
      {" | "}

      {isAuthenticated ? (
        <>
          <NavLink to="/artistas/nuevo">Nuevo artista</NavLink>
          {" | "}
          <button onClick={logout}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <NavLink to="/login">Ingresar</NavLink>
          {" | "}
          <NavLink to="/register">Registrarse</NavLink>
        </>
      )}
    </nav>
  );
}
