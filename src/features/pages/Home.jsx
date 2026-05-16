import { Link } from "react-router-dom";

const features = [
  {
    emoji: "📖",
    title: "Local Recipes",
    desc: "Browse our curated collection of hand-picked recipes.",
    to: "/recipes",
    color: "bg-orange-50 border-orange-100",
  },
  {
    emoji: "🌍",
    title: "Explore Recipes",
    desc: "Discover delicious recipes from our local collection.",
    to: "/explore",
    color: "bg-amber-50 border-amber-100",
  },
  {
    emoji: "❤️",
    title: "Saved Meals",
    desc: "View all your bookmarked favourite recipes.",
    to: "/saved",
    color: "bg-red-50 border-red-100",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight mb-3">
          Welcome to <span className="text-orange-500">SwiftMeals</span>
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto leading-relaxed">
          Your all-in-one recipe companion. Search local meals or discover delicious dishes from our collection.
        </p>
        <div className="flex gap-3 justify-center mt-6">
          <Link
            to="/recipes"
            className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold text-sm hover:bg-orange-600 transition shadow-md shadow-orange-200"
          >
            Browse Recipes
          </Link>
          <Link
            to="/explore"
            className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-50 transition border border-gray-200"
          >
            Explore Recipes →
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {features.map((f) => (
          <Link
            key={f.to}
            to={f.to}
            className={`rounded-2xl border p-5 hover:shadow-md transition-all group ${f.color}`}
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform inline-block">
              {f.emoji}
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500">{f.desc}</p>
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-3 gap-4 text-center">
        {[
          { value: "8+", label: "Local Recipes" },
          { value: "8+", label: "Available Dishes" },
          { value: "Free", label: "No Login Needed" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="text-2xl font-extrabold text-orange-500">{stat.value}</div>
            <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}