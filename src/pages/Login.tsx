
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const schema = z.object({
  email: z.email("Correo electrónico inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres")
});

export default function Login() {
  const { login } = useAuth();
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
      await login(datos);
      navigate("/artistas");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  }

  return (
    <main>
      <h1>Iniciar sesión</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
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
          {isSubmitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>

      <Link to="/register">Crear una cuenta</Link>
    </main>
  );
}
