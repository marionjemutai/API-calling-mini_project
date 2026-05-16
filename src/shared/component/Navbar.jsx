import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "🏠 Home" },
  { to: "/recipes", label: "📖 Recipes" },
  { to: "/explore", label: "🌍 Explore" },
  { to: "/saved", label: "❤️ Saved" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 flex items-center justify-between h-14">
        <Link to="/" className="font-extrabold text-orange-500 text-lg tracking-tight">
          🍽️ SwiftMeals
        </Link>
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                pathname === link.to
                  ? "bg-orange-50 text-orange-600"
                  : "text-gray-500 hover:text-orange-500 hover:bg-orange-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}