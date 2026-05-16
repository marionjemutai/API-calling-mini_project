export default function MealCard({ meal, onClick }) {
  return (
    <div
      onClick={() => onClick(meal)}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
    >
      <div className="relative overflow-hidden h-44">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute bottom-2 left-3 text-white text-xs font-semibold bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {meal.strCategory || "International"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2">{meal.strMeal}</h3>
        <p className="text-xs text-gray-400 mt-1">🌍 {meal.strArea || "International"}</p>
      </div>
    </div>
  );
}