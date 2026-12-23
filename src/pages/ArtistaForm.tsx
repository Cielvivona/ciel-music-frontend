import type { Artista } from "../types/models";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

const schema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
  pais: z.string().optional(),
  genero: z.string().optional()
});

export default function ArtistaForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(editando);
  const [loadError, setLoadError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema)
  });

  useEffect(() => {
    if (id) {
      apiRequest<Artista>(`/api/db/artistas/${id}`)
        .then((artista) => {
          reset({
            nombre: artista.nombre,
            pais: artista.pais || "",
            genero: artista.genero || ""
          });
        })
        .catch((err) => setLoadError(err instanceof Error ? err.message : "Error inesperado"))
        .finally(() => setLoading(false));
    }
  }, [id, reset]);

  async function onSubmit(datos: z.infer<typeof schema>) {
    setError("");

    try {
      const artista = await apiRequest<Artista>(
        editando
          ? `/api/db/artistas/${id}`
          : "/api/db/artistas",
        {
          method: editando ? "PUT" : "POST",
          body: JSON.stringify(datos)
        }
      );

      navigate(`/artistas/${artista.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  }

  if (loading) return <p>Cargando artista...</p>;
  if (loadError) return <p>{loadError}</p>;

  return (
    <main>
      <h1>{editando ? "Editar artista" : "Nuevo artista"}</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Nombre</label>
          <input {...register("nombre")} />
          <p>{errors.nombre?.message}</p>
        </div>

        <div>
          <label>País</label>
          <input {...register("pais")} />
        </div>

        <div>
          <label>Género musical</label>
          <input {...register("genero")} />
        </div>

        {error && <p>{error}</p>}

        <button disabled={isSubmitting}>
          {isSubmitting
            ? "Guardando..."
            : editando
              ? "Guardar cambios"
              : "Crear artista"}
        </button>
      </form>
    </main>
  );
}
