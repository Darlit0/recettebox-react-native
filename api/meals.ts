const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
};

export type MealDetail = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  ingredients: { name: string; measure: string }[];
};

export type MealResponse = {
  meals: {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory?: string;
    strArea?: string;
    strInstructions?: string;
    [key: string]: string | undefined;
  }[] | null;
};

/**
 * Rechercher des recettes par terme
 */
export async function searchMeals(query: string): Promise<Meal[]> {
  if (!query.trim()) return [];

  const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  const data = (await response.json()) as MealResponse;

  if (!data.meals) return [];

  return data.meals.map((meal) => ({
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory,
    strArea: meal.strArea,
  }));
}

/**
 * Récupérer le détail d'une recette par ID
 */
export async function getMealById(id: string): Promise<MealDetail | null> {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  const data = (await response.json()) as MealResponse;

  if (!data.meals || !data.meals[0]) return null;

  const meal = data.meals[0];

  // Extract ingredients
  const ingredients: { name: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const nameKey = `strIngredient${i}` as const;
    const measureKey = `strMeasure${i}` as const;
    const name = meal[nameKey];
    const measure = meal[measureKey];

    if (name && name.trim()) {
      ingredients.push({
        name: name.trim(),
        measure: measure?.trim() || '',
      });
    }
  }

  return {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory || 'Unknown',
    strArea: meal.strArea || 'Unknown',
    strInstructions: meal.strInstructions || '',
    ingredients,
  };
}

/**
 * Récupérer une recette aléatoire
 */
export async function getRandomMeal(): Promise<Meal | null> {
  const response = await fetch(`${BASE_URL}/random.php`);
  const data = (await response.json()) as MealResponse;

  if (!data.meals || !data.meals[0]) return null;

  const meal = data.meals[0];
  return {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    strCategory: meal.strCategory,
    strArea: meal.strArea,
  };
}

/**
 * Récupérer la liste des catégories
 */
export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/categories.php`);
  const data = (await response.json()) as {
    categories: { strCategory: string }[] | null;
  };

  if (!data.categories) return [];

  return data.categories.map((cat) => cat.strCategory);
}
