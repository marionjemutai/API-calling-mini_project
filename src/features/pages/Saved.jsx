import { Link } from "react-router-dom";
import recipes from "../../shared/data/Recipe";
import RecipeCard from "../../shared/component/Recepecard";
import { useSaved } from "../../context/SavedContext";

export default function SavedPage() {
  const { saved } = useSaved();
  const savedRecipes = recipes.filter((r) => saved.includes(r.id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-800">❤️ Saved Recipes</h1>
        <p className="text-sm text-gray-400 mt-1">
          {savedRecipes.length} recipe{savedRecipes.length !== 1 ? "s" : ""} saved
        </p>
      </div>

      {savedRecipes.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <div className="text-6xl mb-4">🤍</div>
          <p className="font-semibold text-gray-500 mb-2">No saved recipes yet</p>
          <p className="text-sm mb-6">Tap the heart icon on any recipe to save it here.</p>
          <Link
            to="/recipes"
            className="px-6 py-3 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 transition"
          >
            Browse Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {savedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}