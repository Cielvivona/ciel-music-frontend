import type { AlbumDetalle as AlbumDetalleData } from "../types/models";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiRequest } from "../services/api";

function formatearDuracion(ms: number | null) {
  if (ms == null) return "—";

  const segundos = Math.floor(ms / 1000);
  const minutos = Math.floor(segundos / 60);

  return `${minutos}:${String(segundos % 60).padStart(2, "0")}`;
}

export default function AlbumDetalle() {
  const { albumId } = useParams();
  if (!albumId) return <p>Álbum no encontrado.</p>;

  return <AlbumContenido key={albumId} albumId={albumId} />;
}

function AlbumContenido({ albumId }: { albumId: string }) {
  const [album, setAlbum] = useState<AlbumDetalleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    apiRequest<AlbumDetalleData>(`/api/db/albums/${albumId}`)
      .then(datos => {
        if (activo) {
          setAlbum(datos);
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
  }, [albumId]);

  if (loading) return <p>Cargando álbum...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!album) return <p>Álbum no encontrado.</p>;

  const canciones = album.canciones || [];

  const duracionTotal = canciones.every(c => c.duracion != null)
    ? canciones.reduce((total, c) => total + (c.duracion ?? 0), 0)
    : null;

  return (
    <main className="album-detail">

      <Link to={`/artistas/${album.artistaId}`}>
        ← Volver al artista
      </Link>

      <div className="album-header">

        <img
          src={album.portadaUrl || "/covers/default.svg"}
          alt={album.titulo}
          onError={e => {
            if (!e.currentTarget.src.endsWith("/covers/default.svg")) {
              e.currentTarget.src = "/covers/default.svg";
            }
          }}
        />

        <div>
          <p>Álbum</p>

          <h1>{album.titulo}</h1>

          <Link to={`/artistas/${album.artistaId}`}>
            {album.artista.nombre}
          </Link>

          <p>
            {album.fechaLanzamiento || album.anio}
            {" · "}
            {canciones.length} canciones
            {canciones.length > 0 && duracionTotal != null &&
              ` · ${formatearDuracion(duracionTotal)}`}
          </p>

          {album.descripcion && (
            <p>{album.descripcion}</p>
          )}
        </div>

      </div>

      <h2>Tracklist</h2>

      {canciones.length === 0 ? (
        <p>No hay canciones importadas todavía.</p>
      ) : (
        <table className="tracklist">
          <thead>
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Duración</th>
            </tr>
          </thead>

          <tbody>
            {canciones.map(cancion => (
              <tr key={cancion.id}>
                <td>
                  {cancion.disco > 1
                    ? `${cancion.disco}-${cancion.numero}`
                    : cancion.numero}
                </td>

                <td>{cancion.titulo}</td>

                <td>
                  {formatearDuracion(cancion.duracion)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {album.musicbrainzId && (
        <a
          href={`https://musicbrainz.org/release-group/${album.musicbrainzId}`}
          target="_blank"
          rel="noreferrer"
        >
          Ver álbum en MusicBrainz
        </a>
      )}

    </main>
  );
}