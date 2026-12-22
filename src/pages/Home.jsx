import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>Ciel Music</h1>
      <p>Explorá artistas, álbumes y discografías.</p>
      <Link to="/artistas">Explorar artistas</Link>
    </main>
  );
}