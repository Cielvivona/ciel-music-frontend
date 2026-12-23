import type { FormEvent } from "react";
import type { Artista, MusicBrainzArtist, MusicBrainzResponse } from "../types/models";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/useAuth";

export default function Explorar() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [resultados, setResultados] = useState<MusicBrainzArtist[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [buscado, setBuscado] = useState(false);
  const [importando, setImportando] = useState<string | null>(null);

  async function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!nombre.trim()) return;

    setLoading(true);
    setError("");
    setResultados([]);
    setBuscado(false);

    try {
      const datos = await apiRequest<MusicBrainzResponse>(
        `/api/artistas?nombre=${encodeURIComponent(nombre.trim())}`
      );

      setResultados(datos.artistas || []);
      setBuscado(true);

    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  }

  async function importar(artista: MusicBrainzArtist) {
    setImportando(artista.id);
    setError("");

    try {
      const nuevo = await apiRequest<Artista>("/api/db/artistas", {
        method: "POST",
        body: JSON.stringify({
          nombre: artista.nombre,
          pais: artista.pais || "",
          genero: artista.genero || ""
        })
      });

      navigate(`/artistas/${nuevo.id}`);

    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setImportando(null);
    }
  }

  return (
    <section className="explore-page">

  <h2>Explorar artistas</h2>
      <p>
        Descubrí artistas de todo el mundo utilizando MusicBrainz.
      </p>

      <form onSubmit={buscar} className="search-form">

        <input
          type="search"
          placeholder="Prince, David Bowie, Ciel Vivona..."
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
        />

        <button disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>

      </form>

      {error && (
        <p className="error-message">{error}</p>
      )}

      {loading && (
        <p>Consultando MusicBrainz...</p>
      )}

      {buscado && resultados.length === 0 && (
        <p>No se encontraron artistas.</p>
      )}

      {resultados.length > 0 && (
        <h2>Resultados de búsqueda</h2>
      )}

      <div className="explore-grid">

        {resultados.map(artista => (
          <article key={artista.id} className="explore-card">

            <div className="artist-avatar">
              {artista.nombre.charAt(0).toUpperCase()}
            </div>

            <h3>{artista.nombre}</h3>

            <p>{artista.pais} · {artista.tipo}</p>

            {artista.genero && (
              <p>{artista.genero}</p>
            )}

            {artista.descripcion && (
              <p>{artista.descripcion}</p>
            )}

            <a
              href={artista.musicbrainzUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver en MusicBrainz ↗
            </a>

            {isAuthenticated ? (
              <button
                disabled={importando !== null}
                onClick={() => importar(artista)}
              >
                {importando === artista.id
                  ? "Importando..."
                  : "+ Importar artista"}
              </button>
            ) : (
              <Link to="/login">
                Ingresar para importar
              </Link>
            )}

          </article>
        ))}

      </div>

      <p className="explore-credit">
        Datos proporcionados por MusicBrainz.
      </p>

    </section>
  );
}