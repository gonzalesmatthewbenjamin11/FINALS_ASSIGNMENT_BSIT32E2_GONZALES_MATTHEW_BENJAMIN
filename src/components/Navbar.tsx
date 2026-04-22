import { NavLink } from "react-router-dom";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary">
      <div className="brand">
        <strong>Matthew Benjamin Gonzales</strong>
        <span>BSIT 32E2 | Personal Website Project</span>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About Me
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Contact Me
        </NavLink>
      </div>

      <ThemeSwitcher />
    </nav>
  );
}
