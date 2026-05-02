# 🍳 XO Recipe

A dynamic recipe application built with React that allows users to browse, search, and filter recipes using [TheMealDB](https://www.themealdb.com/) API.

## Features

- **Recipe Listings** — Browse recipes in a responsive grid with thumbnail, name, and category
- **Search** — Search recipes by name with debounced API calls
- **Filters** — Filter by Category, Cuisine, or Ingredient using dropdown selectors
- **Combined Search & Filter** — Search and filters work together for refined results
- **Recipe Details** — View full recipe with ingredients (with images), step-by-step instructions, and embedded YouTube video
- **Favorites** — Save favorite recipes with `localStorage` persistence across sessions
- **Responsive Design** — Fully responsive layout from mobile to desktop

## Tech Stack

| Technology                                         | Purpose                 |
| -------------------------------------------------- | ----------------------- |
| [React](https://react.dev/)                        | UI library              |
| [Vite](https://vite.dev/)                          | Build tool & dev server |
| [TailwindCSS v4](https://tailwindcss.com/)         | Utility-first styling   |
| [Axios](https://axios-http.com/)                   | HTTP client             |
| [React Router v7](https://reactrouter.com/)        | Client-side routing     |
| [TheMealDB API](https://www.themealdb.com/api.php) | Recipe data source      |

## Project Structure

```
src/
├── api/
│   └── mealApi.js             # API service layer (Axios)
├── components/
│   ├── FilterBar.jsx           # Category/Cuisine/Ingredient dropdowns
│   ├── Loader.jsx              # Loading spinner
│   ├── Navbar.jsx              # Top navigation bar
│   ├── RecipeCard.jsx          # Recipe card with favorite toggle
│   └── SearchBar.jsx           # Search input
├── context/
│   └── FavoritesContext.jsx    # Favorites state + localStorage
├── pages/
│   ├── Favorites.jsx           # Saved favorites page
│   ├── Home.jsx                # Main listing with search & filters
│   └── RecipeDetail.jsx        # Full recipe detail page
├── App.jsx                     # Router setup
├── main.jsx                    # Entry point
└── index.css                   # TailwindCSS import
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd xo-recipe

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Build for Production

```bash
npm run build
npm run preview
```

## API Reference

This app uses [TheMealDB](https://www.themealdb.com/api.php) free API with test key `1`.

| Endpoint                   | Description                 |
| -------------------------- | --------------------------- |
| `/search.php?s=name`       | Search meals by name        |
| `/lookup.php?i=id`         | Get full meal details by ID |
| `/filter.php?c=category`   | Filter by category          |
| `/filter.php?a=area`       | Filter by cuisine/area      |
| `/filter.php?i=ingredient` | Filter by main ingredient   |
| `/list.php?c=list`         | List all categories         |
| `/list.php?a=list`         | List all areas              |
| `/list.php?i=list`         | List all ingredients        |
