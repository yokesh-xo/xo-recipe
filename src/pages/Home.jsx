import { useEffect, useState, useMemo } from "react";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import {
  searchMealsByName,
  getCategories,
  getAreas,
  getIngredientsList,
  filterByCategory,
  filterByArea,
  filterByIngredient,
} from "../api/mealApi";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [ingredients, setIngredients] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState("");

  // Load filter options once
  useEffect(() => {
    Promise.all([getCategories(), getAreas(), getIngredientsList()]).then(
      ([cats, ars, ings]) => {
        setCategories(cats);
        setAreas(ars);
        setIngredients(ings.slice(0, 100)); // limit ingredients list
      },
    );
  }, []);

  // Fetch meals based on filters or search
  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      try {
        let result;
        if (selectedCategory) {
          result = await filterByCategory(selectedCategory);
        } else if (selectedArea) {
          result = await filterByArea(selectedArea);
        } else if (selectedIngredient) {
          result = await filterByIngredient(selectedIngredient);
        } else {
          result = await searchMealsByName(search);
        }
        setMeals(result);
      } catch {
        setMeals([]);
      }
      setLoading(false);
    };

    const debounce = setTimeout(fetchMeals, 400);
    return () => clearTimeout(debounce);
  }, [search, selectedCategory, selectedArea, selectedIngredient]);

  // Client-side search filtering when a filter is active
  const filteredMeals = useMemo(() => {
    if (!search || selectedCategory || selectedArea || selectedIngredient) {
      // If no search term, or search not applicable with filter API, show all
      if (!search) return meals;
      // Client-side filter by name when a filter is active
      return meals.filter((m) =>
        m.strMeal.toLowerCase().includes(search.toLowerCase()),
      );
    }
    return meals;
  }, [meals, search, selectedCategory, selectedArea, selectedIngredient]);

  const handleClearFilters = () => {
    setSelectedCategory("");
    setSelectedArea("");
    setSelectedIngredient("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Discover Recipes
        </h1>
        <p className="text-gray-500">
          Search and filter through thousands of delicious recipes
        </p>
      </div>

      <div className="space-y-5 mb-10">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          categories={categories}
          areas={areas}
          ingredients={ingredients}
          selectedCategory={selectedCategory}
          selectedArea={selectedArea}
          selectedIngredient={selectedIngredient}
          onCategoryChange={(v) => {
            setSelectedCategory(v);
            setSelectedArea("");
            setSelectedIngredient("");
          }}
          onAreaChange={(v) => {
            setSelectedArea(v);
            setSelectedCategory("");
            setSelectedIngredient("");
          }}
          onIngredientChange={(v) => {
            setSelectedIngredient(v);
            setSelectedCategory("");
            setSelectedArea("");
          }}
          onClear={handleClearFilters}
        />
      </div>

      {loading ? (
        <Loader />
      ) : filteredMeals.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-lg">
            No recipes found. Try a different search or filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMeals.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}
