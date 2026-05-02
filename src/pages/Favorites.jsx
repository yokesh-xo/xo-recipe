import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Your Favorites
        </h1>
        <p className="text-gray-500">Recipes you've saved for later</p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">💔</p>
          <p className="text-lg mb-4">No favorite recipes yet.</p>
          <Link to="/" className="text-orange-500 hover:underline font-medium">
            Browse recipes →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}
