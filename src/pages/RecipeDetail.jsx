import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMealById } from "../api/mealApi";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";

export default function RecipeDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    getMealById(id)
      .then(setMeal)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!meal) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-lg text-gray-500">Recipe not found.</p>
        <Link
          to="/"
          className="text-orange-500 hover:underline mt-4 inline-block"
        >
          ← Back to recipes
        </Link>
      </div>
    );
  }

  // Extract ingredients
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ ingredient: ing, measure: measure || "" });
    }
  }

  const fav = isFavorite(meal.idMeal);

  // Extract YouTube embed URL
  const youtubeEmbed = meal.strYoutube
    ? meal.strYoutube.replace("watch?v=", "embed/")
    : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center text-orange-500 hover:text-orange-600 mb-6 text-sm font-medium"
      >
        ← Back to recipes
      </Link>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-64 sm:h-80 object-cover"
        />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {meal.strMeal}
              </h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {meal.strCategory && (
                  <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full">
                    {meal.strCategory}
                  </span>
                )}
                {meal.strArea && (
                  <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
                    📍 {meal.strArea}
                  </span>
                )}
                {meal.strTags &&
                  meal.strTags.split(",").map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full"
                    >
                      {tag.trim()}
                    </span>
                  ))}
              </div>
            </div>
            <button
              onClick={() => toggleFavorite(meal)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                fav
                  ? "bg-red-50 text-red-500 hover:bg-red-100"
                  : "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-500"
              }`}
            >
              {fav ? "❤️ Favorited" : "🤍 Add to Favorites"}
            </button>
          </div>

          {/* Ingredients */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Ingredients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ingredients.map(({ ingredient, measure }, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2"
                >
                  <img
                    src={`https://www.themealdb.com/images/ingredients/${ingredient}-Small.png`}
                    alt={ingredient}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-gray-700 text-sm">
                    <strong>{measure}</strong> {ingredient}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Instructions
            </h2>
            <div className="prose prose-gray max-w-none">
              {meal.strInstructions
                .split("\n")
                .filter(Boolean)
                .map((para, idx) => (
                  <p key={idx} className="text-gray-600 leading-relaxed mb-3">
                    {para}
                  </p>
                ))}
            </div>
          </div>

          {/* Video */}
          {youtubeEmbed && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Video Tutorial
              </h2>
              <div className="aspect-video rounded-xl overflow-hidden">
                <iframe
                  src={youtubeEmbed}
                  title={meal.strMeal}
                  className="w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
