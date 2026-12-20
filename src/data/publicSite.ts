/* Content for the public MyPlate site (Recipes + Pantry).
   Edit recipes here. Costs are per serving, in dollars. */

export interface Recipe {
  keywords: string[];
  title: string;
  time: string;
  servings: number;
  costPerServing: number;
  takeoutCost: number;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    keywords: ["rice", "beans", "canned beans", "black beans"],
    title: "Budget Beans & Rice Bowl",
    time: "15 min",
    servings: 2,
    costPerServing: 1.1,
    takeoutCost: 9.5,
    ingredients: ["1 cup rice", "1 can black beans", "1 tsp cumin", "1/2 lime", "hot sauce (opt.)"],
    steps: ["Cook rice according to package directions.", "Drain and rinse beans, warm in a pan with cumin.", "Combine rice and beans, squeeze lime on top."],
  },
  {
    keywords: ["pasta", "canned tomatoes", "tomato", "garlic"],
    title: "5-Ingredient Tomato Pasta",
    time: "20 min",
    servings: 3,
    costPerServing: 1.4,
    takeoutCost: 11,
    ingredients: ["pasta", "1 can crushed tomatoes", "2 cloves garlic", "olive oil", "salt"],
    steps: ["Boil pasta until al dente.", "Sauté garlic in olive oil, add tomatoes, simmer 8 min.", "Toss pasta in sauce and serve."],
  },
  {
    keywords: ["eggs", "spinach", "cheese", "egg"],
    title: "Dorm-Style Spinach Egg Scramble",
    time: "8 min",
    servings: 1,
    costPerServing: 1.8,
    takeoutCost: 7,
    ingredients: ["2 eggs", "handful spinach", "1 tbsp shredded cheese", "pinch salt"],
    steps: ["Whisk eggs with a splash of water.", "Cook in a pan on low, fold in spinach.", "Top with cheese right before serving."],
  },
  {
    keywords: ["oats", "banana", "peanut butter", "oatmeal", "milk"],
    title: "Overnight Budget Oats",
    time: "5 min + overnight",
    servings: 1,
    costPerServing: 0.9,
    takeoutCost: 6,
    ingredients: ["1/2 cup oats", "1/2 cup milk", "1 banana", "1 tbsp peanut butter"],
    steps: ["Combine oats and milk in a jar, refrigerate overnight.", "Top with sliced banana and peanut butter before eating."],
  },
];

export const FALLBACK_RECIPE: Recipe = {
  keywords: [],
  title: "Pantry Stir-Fry",
  time: "15 min",
  servings: 2,
  costPerServing: 1.6,
  takeoutCost: 10,
  ingredients: ["whatever veggies you have", "1 protein source", "soy sauce", "rice or noodles"],
  steps: ["Chop and cook your protein first.", "Add vegetables, stir-fry 5-6 minutes.", "Add sauce and serve over rice or noodles."],
};

export const RECIPE_SUGGESTIONS = ["rice, beans", "eggs, spinach", "oats, banana", "pasta, garlic"];

/** Example pantry shown to first-time visitors (days until expiry). */
export const STARTER_PANTRY: { name: string; daysLeft: number }[] = [
  { name: "Spinach", daysLeft: 2 },
  { name: "Canned black beans", daysLeft: 120 },
  { name: "Milk", daysLeft: 4 },
  { name: "Bananas", daysLeft: 1 },
];

/** Items expiring within this many days are flagged. */
export const URGENT_DAYS = 3;

/** Best-matching recipe by keyword overlap; falls back to a general stir-fry. */
export function matchRecipe(text: string): Recipe {
  const t = text.toLowerCase();
  let best: Recipe | null = null;
  let bestScore = 0;
  for (const r of RECIPES) {
    const score = r.keywords.filter(k => t.includes(k)).length;
    if (score > bestScore) { bestScore = score; best = r; }
  }
  return best ?? FALLBACK_RECIPE;
}
