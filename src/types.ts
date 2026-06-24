export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number; // in grams
  carbs: number; // in grams
  fats: number; // in grams
  servingSize: string;
  mealType: MealType;
  timestamp: string; // ISO string
  imageUrl?: string;
  isCustom?: boolean;
}

export interface DailySummary {
  date: string; // YYYY-MM-DD
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  targetCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFats: number;
}

export interface RecipeSuggestion {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
  whyRecommended: string;
}

export interface AnalysisResponse {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  servingSize: string;
  description: string;
  confidence: number; // 0 to 100
}
