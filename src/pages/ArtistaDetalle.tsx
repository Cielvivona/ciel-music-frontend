import type { ArtistaDetalle as ArtistaDetalleData } from "../types/models";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/useAuth";

export default function ArtistaDetalle() {
  const { id } = useParams();
  if (!id) return <p>Artista no encontrado.</p>;

  return <ArtistaContenido key={id} id={id} />;
}

function ArtistaContenido({ id }: { id: string }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [artista, setArtista] = useState<ArtistaDetalleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let activo = true;

    apiRequest<ArtistaDetalleData>(`/api/db/artistas/${id}`)
      .then(datos => {
        if (activo) {
          setArtista(datos);
          setError("");
        }
      })
      .catch(err => {
        if (activo) setError(err instanceof Error ? err.message : "Error inesperado");
      })
      .finally(() => {
        if (activo) setLoading(false);
      });

    return () => {
      activo = false;
    };
  }, [id]);

  async function eliminarArtista() {
    if (!window.confirm("¿Eliminar este artista?")) return;

    setDeleteError("");
    setDeleting(true);

    try {
      await apiRequest(`/api/db/artistas/${id}`, {
        method: "DELETE"
      });

      navigate("/artistas");
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setDeleting(false);
    }
  }

  async function eliminarAlbum(albumId: number) {
    if (!window.confirm("¿Eliminar este álbum y sus canciones?")) return;

    setDeleteError("");
    setDeleting(true);

    try {
      await apiRequest(`/api/db/albums/${albumId}`, {
        method: "DELETE"
      });

      setArtista(anterior => anterior === null ? null : ({
        ...anterior,
        albums: anterior.albums.filter(
          album => album.id !== albumId
        )
      }));
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p>Cargando artista...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!artista) return <p>Artista no encontrado</p>;

  const albumsOrdenados = [...artista.albums].sort(
    (a, b) => b.anio - a.anio
  );

  return (
    <main className="artist-detail">

      <Link to="/artistas">Volver a artistas</Link>

      {artista.fotoUrl && (
        <img
          src={artista.fotoUrl}
          alt={artista.nombre}
          className="artist-photo"
        />
      )}

      <h1>{artista.nombre}</h1>
      <p>{artista.pais} · {artista.genero}</p>

      {artista.musicbrainzId && (
        <a
          href={`https://musicbrainz.org/artist/${artista.musicbrainzId}`}
          target="_blank"
          rel="noreferrer"
        >
          Ver perfil en MusicBrainz
        </a>
      )}

      {isAuthenticated && (
        <div className="artist-actions">
          <Link to={`/artistas/${id}/editar`}>
            Editar artista
          </Link>

          <button
            onClick={eliminarArtista}
            disabled={deleting}
          >
            Eliminar artista
          </button>
        </div>
      )}

      {deleteError && (
        <p className="error-message">{deleteError}</p>
      )}

      <div className="discography-header">
        <h2>Discografía</h2>

        {isAuthenticated && (
          <Link to={`/artistas/${id}/albums/nuevo`}>
            + Nuevo álbum
          </Link>
        )}
      </div>

      {albumsOrdenados.length === 0 && (
        <p>No hay álbumes registrados.</p>
      )}

      <div className="albums-grid">
        {albumsOrdenados.map(album => (
          <article key={album.id} className="album-card">

            <Link
              to={`/albums/${album.id}`}
              className="album-link"
            >
              <img
                src={album.portadaUrl || "/covers/default.svg"}
                alt={`Portada de ${album.titulo}`}
                className="album-cover"
                loading="lazy"
                onError={e => {
                  if (!e.currentTarget.src.endsWith("/covers/default.svg")) {
                    e.currentTarget.src = "/covers/default.svg";
                  }
                }}
              />

              <h3>{album.titulo}</h3>
            </Link>

            <p>{album.anio} · Álbum</p>

            <Link to={`/albums/${album.id}`}>
              Ver canciones →
            </Link>

            {album.descripcion && (
              <p>{album.descripcion}</p>
            )}

            {isAuthenticated && (
              <div className="album-actions">
                <Link
                  to={`/artistas/${id}/albums/${album.id}/editar`}
                >
                  Editar
                </Link>

                <button
                  onClick={() => eliminarAlbum(album.id)}
                  disabled={deleting}
                >
                  Eliminar
                </button>
              </div>
            )}

          </article>
        ))}
      </div>
    </main>
  );
}