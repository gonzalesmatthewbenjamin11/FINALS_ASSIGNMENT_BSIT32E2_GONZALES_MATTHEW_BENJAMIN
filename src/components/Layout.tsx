import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Navbar />
      </header>
      <main className="page-stack">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
