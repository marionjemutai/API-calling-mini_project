import { useParams, useNavigate } from "react-router-dom";
import recipes from "../../shared/data/Recipe";
import { useSaved } from "../../context/SavedContext";

export default function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSaved();

  const recipe = recipes.find((r) => r.id === Number(id));

  if (!recipe) {
    return (
      <div className="text-center py-24 text-gray-400">
        <div className="text-5xl mb-3">😕</div>
        <p className="font-medium">Recipe not found</p>
        <button
          onClick={() => navigate("/recipes")}
          className="mt-4 text-sm text-orange-500 underline"
        >
          Back to Recipes
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-orange-500 transition mb-5"
      >
        ← Back
      </button>

      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-400 to-red-400 rounded-3xl p-10 text-center mb-6">
        <div className="text-8xl mb-4">{recipe.emoji}</div>
        <h1 className="text-2xl font-extrabold text-white">{recipe.name}</h1>
        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${recipe.tagColor}`}>
          {recipe.tag}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6 text-center px-2">{recipe.description}</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Time", value: recipe.time, icon: "⏱️" },
          { label: "Calories", value: `${recipe.calories} kcal`, icon: "🔥" },
          { label: "Rating", value: `${recipe.rating} ★`, icon: "⭐" },
        ].map((stat) => (
          <div key={stat.label} className="bg-amber-50 rounded-2xl p-4 text-center border border-amber-100">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-sm font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Category & Cuisine */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <p className="text-xs text-gray-400 mb-1">Category</p>
          <p className="text-sm font-semibold text-gray-700">{recipe.category}</p>
        </div>
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <p className="text-xs text-gray-400 mb-1">Meal Type</p>
          <p className="text-sm font-semibold text-gray-700">{recipe.tag}</p>
        </div>
      </div>

      {/* Ingredients */}
      <h2 className="font-semibold text-gray-700 mb-3">🧂 Ingredients</h2>
      <div className="flex flex-wrap gap-2 mb-8">
        {recipe.ingredients.map((ing) => (
          <span
            key={ing}
            className="px-3 py-1.5 bg-orange-50 text-orange-700 rounded-full text-sm border border-orange-100"
          >
            {ing}
          </span>
        ))}
      </div>

      {/* Save Button */}
      <button
        onClick={() => toggleSave(recipe.id)}
        className={`w-full py-4 rounded-2xl font-semibold text-sm transition ${
          isSaved(recipe.id)
            ? "bg-red-50 text-red-500 border border-red-200"
            : "bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-200"
        }`}
      >
        {isSaved(recipe.id) ? "❤️ Saved to Favourites" : "🤍 Save Recipe"}
      </button>
    </div>
  );
}