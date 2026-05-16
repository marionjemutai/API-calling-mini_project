import { Link } from "react-router-dom";
import { useSaved } from "../../context/SavedContext";

export default function RecipeCard({ recipe }) {
  const { isSaved, toggleSave } = useSaved();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden group">
      {/* Thumbnail */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 text-center relative">
        <div className="text-5xl group-hover:scale-110 transition-transform duration-200">
          {recipe.emoji}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleSave(recipe.id);
          }}
          className="absolute top-3 right-3 text-lg hover:scale-125 transition-transform"
        >
          {isSaved(recipe.id) ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-800 text-sm leading-tight">{recipe.name}</h3>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ml-2 shrink-0 ${recipe.tagColor}`}>
            {recipe.tag}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>⏱️ {recipe.time}</span>
          <span>🔥 {recipe.calories} kcal</span>
          <span className="ml-auto font-medium text-amber-500">★ {recipe.rating}</span>
        </div>
        <Link
          to={`/recipes/${recipe.id}`}
          className="block text-center text-xs font-semibold text-orange-500 border border-orange-200 rounded-lg py-2 hover:bg-orange-50 transition"
        >
          View Recipe →
        </Link>
      </div>
    </div>
  );
}