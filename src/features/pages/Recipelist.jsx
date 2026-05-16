import { useState } from "react";
import recipes from "../../shared/data/Recipe";
import RecipeCard from "../../shared/component/Recepecard";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

export default function RecipeListPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = recipes.filter((r) => {
    const matchCategory = activeCategory === "All" || r.category === activeCategory;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-amber-400 px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-extrabold text-white mb-1">📖 Recipes</h1>
          <p className="text-orange-100 text-sm mb-5">Browse our hand-picked collection</p>
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white text-sm"
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                activeCategory === cat
                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200"
                  : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-xs text-gray-400 mb-4">{filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found</p>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-12">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}

          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-16 text-gray-400">
              <div className="text-5xl mb-3">🍽️</div>
              <p className="font-medium">No recipes found</p>
              <p className="text-sm mt-1">Try a different keyword or category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}