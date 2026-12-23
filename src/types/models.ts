export interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

export interface Credenciales {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface Artista {
  id: number;
  nombre: string;
  pais: string | null;
  genero: string | null;
  fotoUrl: string | null;
  musicbrainzId: string | null;
  createdAt: string;
}

export interface Album {
  id: number;
  titulo: string;
  anio: number;
  descripcion: string | null;
  portadaUrl: string | null;
  musicbrainzId: string | null;
  fechaLanzamiento: string | null;
  artistaId: number;
  createdAt: string;
}

export interface Cancion {
  id: number;
  titulo: string;
  numero: number;
  disco: number;
  duracion: number | null;
  musicbrainzId: string | null;
  albumId: number;
}

export interface ArtistaDetalle extends Artista {
  albums: Album[];
}

export interface AlbumDetalle extends Album {
  artista: Artista;
  canciones: Cancion[];
}

export interface ArtistasResponse {
  artistas: Artista[];
}

export interface MusicBrainzArtist {
  id: string;
  nombre: string;
  pais: string;
  tipo: string;
  genero: string;
  descripcion: string;
  musicbrainzUrl: string;
}

export interface MusicBrainzResponse {
  artistas: MusicBrainzArtist[];
}
