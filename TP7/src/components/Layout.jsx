
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Outlet />
      </main>

      <footer>
        <p>© 2026 - Mon Blog React</p>
      </footer>
    </>
  );
}

export default Layout;
