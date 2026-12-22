import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <footer>
        Ciel Music API &copy; {new Date().getFullYear()}
      </footer>
    </>
  );
}