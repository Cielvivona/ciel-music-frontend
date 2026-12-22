import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import Artistas from "./pages/Artistas";
import ArtistaDetalle from "./pages/ArtistaDetalle";
import ArtistaForm from "./pages/ArtistaForm";
import AlbumForm from "./pages/AlbumForm";
import AlbumDetalle from "./pages/AlbumDetalle";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>

            {/* Public routes */}
            <Route index element={<Home />} />
            <Route path="artistas" element={<Artistas />} />
            <Route path="artistas/:id" element={<ArtistaDetalle />} />
            <Route path="albums/:albumId" element={<AlbumDetalle />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>

              <Route
                path="artistas/nuevo"
                element={<ArtistaForm key="nuevo" />}
              />

              <Route
                path="artistas/:id/editar"
                element={<ArtistaForm key="editar" />}
              />

              <Route
                path="artistas/:id/albums/nuevo"
                element={<AlbumForm key="nuevo-album" />}
              />

              <Route
                path="artistas/:id/albums/:albumId/editar"
                element={<AlbumForm key="editar-album" />}
              />

            </Route>

            {/* 404 page */}
            <Route path="*" element={<NotFound />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}