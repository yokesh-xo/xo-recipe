export default function FilterBar({
  categories,
  areas,
  ingredients,
  selectedCategory,
  selectedArea,
  selectedIngredient,
  onCategoryChange,
  onAreaChange,
  onIngredientChange,
  onClear,
}) {
  const selectClass =
    "px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer";

  const hasFilter = selectedCategory || selectedArea || selectedIngredient;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className={selectClass}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.strCategory} value={c.strCategory}>
            {c.strCategory}
          </option>
        ))}
      </select>

      <select
        value={selectedArea}
        onChange={(e) => onAreaChange(e.target.value)}
        className={selectClass}
      >
        <option value="">All Cuisines</option>
        {areas.map((a) => (
          <option key={a.strArea} value={a.strArea}>
            {a.strArea}
          </option>
        ))}
      </select>

      <select
        value={selectedIngredient}
        onChange={(e) => onIngredientChange(e.target.value)}
        className={selectClass}
      >
        <option value="">All Ingredients</option>
        {ingredients.map((i) => (
          <option key={i.strIngredient} value={i.strIngredient}>
            {i.strIngredient}
          </option>
        ))}
      </select>

      {hasFilter && (
        <button
          onClick={onClear}
          className="px-3 py-2 rounded-lg bg-red-50 text-red-500 text-sm font-medium hover:bg-red-100 transition-colors cursor-pointer"
        >
          ✕ Clear Filters
        </button>
      )}
    </div>
  );
}
