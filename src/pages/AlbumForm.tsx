import type { ArtistaDetalle } from "../types/models";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useParams, Link } from "react-router-dom";
import { apiRequest } from "../services/api";

const schema = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio"),
  anio: z.number().int().min(1900).max(2100),
  descripcion: z.string().optional()
});

export default function AlbumForm() {
  const { id, albumId } = useParams();
  const editando = Boolean(albumId);
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema)
  });

  useEffect(() => {
    apiRequest<ArtistaDetalle>(`/api/db/artistas/${id}`)
      .then((artista) => {
        if (albumId) {
          const album = artista.albums.find(
            (a) => a.id === Number(albumId)
          );

          if (!album) {
            throw new Error("Álbum no encontrado");
          }

          reset({
            titulo: album.titulo,
            anio: album.anio,
            descripcion: album.descripcion || ""
          });
        }
      })
      .catch((err) => setLoadError(err instanceof Error ? err.message : "Error inesperado"))
      .finally(() => setLoading(false));
  }, [id, albumId, reset]);

  async function onSubmit(datos: z.infer<typeof schema>) {
    setError("");

    try {
      await apiRequest(
        editando
          ? `/api/db/albums/${albumId}`
          : "/api/db/albums",
        {
          method: editando ? "PUT" : "POST",
          body: JSON.stringify({
            ...datos,
            artistaId: Number(id)
          })
        }
      );

      navigate(`/artistas/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  }

  if (loading) return <p>Cargando...</p>;
  if (loadError) return <p>{loadError}</p>;

  return (
    <main>
      <Link to={`/artistas/${id}`}>Volver al artista</Link>

      <h1>{editando ? "Editar álbum" : "Nuevo álbum"}</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Título</label>
          <input {...register("titulo")} />
          <p>{errors.titulo?.message}</p>
        </div>

        <div>
          <label>Año</label>
          <input
            type="number"
            {...register("anio", { valueAsNumber: true })}
          />
          <p>{errors.anio?.message}</p>
        </div>

        <div>
          <label>Descripción</label>
          <textarea {...register("descripcion")} />
        </div>

        {error && <p>{error}</p>}

        <button disabled={isSubmitting}>
          {isSubmitting
            ? "Guardando..."
            : editando
              ? "Guardar cambios"
              : "Crear álbum"}
        </button>
      </form>
    </main>
  );
}
