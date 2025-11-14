import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Moon, Sun, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const loc = useLocation();

  return (
    <nav
      className={`flex items-center justify-between px-6 py-4 sticky top-0 z-40 shadow-sm transition
        ${theme === "dark" ? "bg-neutral-900 text-white" : "bg-white text-black"}
      `}
    >
      <Link to="/" className="text-2xl font-extrabold">KFStudio</Link>

      <div className="flex items-center gap-6">
        <Link
          to="/"
          className={`${loc.pathname === "/" ? "font-semibold" : "opacity-70"}`}
        >
          Home
        </Link>

        <Link
          to="/gallery"
          className={`${loc.pathname === "/gallery" ? "font-semibold" : "opacity-70"}`}
        >
          Gallery
        </Link>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-md hover:bg-neutral-800/20"
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </button>
      </div>
    </nav>
  );
}
