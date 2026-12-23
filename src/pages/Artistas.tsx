import type { Artista, ArtistasResponse } from "../types/models";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import Explorar from "./Explorar";

export default function Artistas() {
  const [artistas, setArtistas] = useState<Artista[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pestana, setPestana] = useState("biblioteca");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    apiRequest<ArtistasResponse>("/api/db/artistas?limit=100")
      .then(data => setArtistas(data.artistas))
      .catch(err => setError(err instanceof Error ? err.message : "Error inesperado"))
      .finally(() => setLoading(false));
  }, []);

  const artistasFiltrados = artistas.filter(artista =>
    artista.nombre.toLowerCase().includes(
      busqueda.trim().toLowerCase()
    )
  );

  return (
    <main className="artists-page">

      <h1>Artistas</h1>
      <p>Descubrí música y administrá tu biblioteca.</p>

      <div className="artists-tabs">

        <button
          className={pestana === "biblioteca" ? "active" : ""}
          onClick={() => setPestana("biblioteca")}
        >
          Mi biblioteca
        </button>

        <button
          className={pestana === "explorar" ? "active" : ""}
          onClick={() => setPestana("explorar")}
        >
          Explorar
        </button>

      </div>

      {pestana === "biblioteca" && (
        <section>

          <div className="search-form">
            <input
              type="search"
              placeholder="Buscar en mi biblioteca..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>

          {loading && <p>Cargando artistas...</p>}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && artistasFiltrados.length === 0 && (
            <p>No se encontraron artistas.</p>
          )}

          <div className="library-grid">

            {artistasFiltrados.map(artista => (
              <Link
                key={artista.id}
                to={`/artistas/${artista.id}`}
                className="library-card"
              >

                {artista.fotoUrl ? (
                  <img
                    src={artista.fotoUrl}
                    alt={artista.nombre}
                    className="library-avatar"
                  />
                ) : (
                  <div className="artist-avatar">
                    {artista.nombre.charAt(0).toUpperCase()}
                  </div>
                )}

                <h2>{artista.nombre}</h2>

                <p>{artista.pais || "País desconocido"}</p>
                <p>{artista.genero || "Artista"}</p>

                <span>Ver discografía →</span>

              </Link>
            ))}

          </div>

        </section>
      )}

      {pestana === "explorar" && (
        <Explorar />
      )}

    </main>
  );
}