import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      pathname === path
        ? "bg-orange-500 text-white"
        : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link
          to="/"
          className="text-2xl font-bold text-orange-500 tracking-tight"
        >
          🍳 XO Recipe
        </Link>
        <div className="flex gap-1">
          <Link to="/" className={linkClass("/")}>
            Home
          </Link>
          <Link to="/favorites" className={linkClass("/favorites")}>
            ❤️ Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}
