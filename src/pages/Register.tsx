
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

const schema = z.object({
  nombre: z.string().trim().min(1, "Nombre obligatorio"),
  email: z.email("Correo electrónico inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres")
});

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema)
  });

  async function onSubmit(datos: z.infer<typeof schema>) {
    setError("");

    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(datos)
      });

      navigate("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  }

  return (
    <main>
      <h1>Crear cuenta</h1>

      <img
        src="/alma-register.png"
        alt="Alma - Ciel Music API"
        className="register-alma"
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Nombre</label>
          <input {...register("nombre")} />
          <p>{errors.nombre?.message}</p>
        </div>

        <div>
          <label>Correo electrónico</label>
          <input type="email" {...register("email")} />
          <p>{errors.email?.message}</p>
        </div>

        <div>
          <label>Contraseña</label>
          <input type="password" {...register("password")} />
          <p>{errors.password?.message}</p>
        </div>

        {error && <p>{error}</p>}

        <button disabled={isSubmitting}>
          {isSubmitting ? "Registrando..." : "Registrarse"}
        </button>
      </form>
    </main>
  );
}
