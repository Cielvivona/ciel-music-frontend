const API_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly detalles?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token");

  const headers = new Headers({
    "Content-Type": "application/json"
  });

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  new Headers(options.headers).forEach((value, key) => {
    headers.set(key, value);
  });

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return null as T;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(
      data.error || "Error en la API",
      response.status,
      data.detalles
    );
  }

  return data as T;
}