import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeCard({ meal }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(meal.idMeal);

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
      <Link to={`/recipe/${meal.idMeal}`} className="block">
        <div className="relative overflow-hidden">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {meal.strCategory && (
            <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {meal.strCategory}
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 group-hover:text-orange-500 transition-colors line-clamp-1">
            {meal.strMeal}
          </h3>
          {meal.strArea && (
            <p className="text-sm text-gray-500 mt-1">📍 {meal.strArea}</p>
          )}
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          onClick={() => toggleFavorite(meal)}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            fav
              ? "bg-red-50 text-red-500 hover:bg-red-100"
              : "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-500"
          }`}
        >
          {fav ? "❤️ Remove Favorite" : "🤍 Add to Favorites"}
        </button>
      </div>
    </div>
  );
}
