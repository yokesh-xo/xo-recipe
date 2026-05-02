import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const api = axios.create({ baseURL: BASE_URL });

export const searchMealsByName = async (name) => {
  const { data } = await api.get("/search.php", { params: { s: name } });
  return data.meals || [];
};

export const getMealById = async (id) => {
  const { data } = await api.get("/lookup.php", { params: { i: id } });
  return data.meals?.[0] || null;
};

export const getCategories = async () => {
  const { data } = await api.get("/list.php", { params: { c: "list" } });
  return data.meals || [];
};

export const getAreas = async () => {
  const { data } = await api.get("/list.php", { params: { a: "list" } });
  return data.meals || [];
};

export const getIngredientsList = async () => {
  const { data } = await api.get("/list.php", { params: { i: "list" } });
  return data.meals || [];
};

export const filterByCategory = async (category) => {
  const { data } = await api.get("/filter.php", { params: { c: category } });
  return data.meals || [];
};

export const filterByArea = async (area) => {
  const { data } = await api.get("/filter.php", { params: { a: area } });
  return data.meals || [];
};

export const filterByIngredient = async (ingredient) => {
  const { data } = await api.get("/filter.php", { params: { i: ingredient } });
  return data.meals || [];
};
