import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <footer className="footer">
  <p>© {new Date().getFullYear()} Ciel Music</p>

  <p className="art-credits">
    Alma-chan artwork by Bian.katz · miaumiauzmiau ·
    matox_17 / matox177
  </p>
</footer>
    </>
  );
}