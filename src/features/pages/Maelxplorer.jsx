import { useState } from "react";
import recipes from "../../shared/data/Recipe";
import RecepeCard from "../../shared/component/Recepecard";

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert"];

export default function MealExplorerPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = recipes.filter((recipe) => {
    const matchCategory = activeCategory === "All" || recipe.category === activeCategory;
    const matchSearch = recipe.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <div className="bg-gradient-to-br from-emerald-500 via-lime-400 to-amber-400 px-6 pt-10 pb-14">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">🌿 Recipe Explorer</h1>
          <p className="text-green-100 text-sm mb-5">Browse our local recipe collection without external API calls.</p>

          <div className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white text-sm"
            />
            <button
              type="button"
              onClick={() => setSearch("")}
              className="px-5 py-3 bg-white text-green-600 font-bold rounded-xl hover:bg-green-50 transition text-sm"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                activeCategory === cat
                  ? "bg-green-600 text-white border-green-600 shadow-md shadow-green-200"
                  : "bg-white text-gray-600 border-gray-200 hover:border-green-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mb-4">
          {filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">😕</p>
            <p className="text-gray-500 text-sm">No recipes match your keywords or selected category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-12">
            {filtered.map((recipe) => (
              <RecepeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}