import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
     <img
  src="/LFMICC25BDWRESSi.png"
  alt="Ciel Music Cover"
  style={{
    width: "100%",
    maxHeight: "400px",
    objectFit: "cover",
    objectPosition: "center 15%",
    borderRadius: "12px",
    marginBottom: "24px"
  }}
/>

      <h1>Ciel Music</h1>
      <p>Explorá artistas, álbumes y discografías.</p>
      <Link to="/artistas">Explorar artistas</Link>
    </main>
  );
}