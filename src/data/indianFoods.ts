export interface IndianFoodPreset {
  name: string;
  category: "Breads" | "Curries & Dals" | "Rice & Biryani" | "Breakfast & Snacks" | "Desserts" | "Beverages";
  calories: number;
  protein: number; // in grams
  carbs: number; // in grams
  fats: number; // in grams
  servingSize: string;
}

export const INDIAN_FOOD_PRESETS: IndianFoodPreset[] = [
  // Breads
  { name: "Roti / Phulka (Without Ghee)", category: "Breads", calories: 85, protein: 3, carbs: 18, fats: 0.5, servingSize: "1 piece" },
  { name: "Roti / Phulka (With Ghee)", category: "Breads", calories: 120, protein: 3, carbs: 18, fats: 4.5, servingSize: "1 piece" },
  { name: "Aloo Paratha (Medium size)", category: "Breads", calories: 290, protein: 6, carbs: 45, fats: 10, servingSize: "1 paratha" },
  { name: "Paneer Paratha", category: "Breads", calories: 340, protein: 12, carbs: 40, fats: 14, servingSize: "1 paratha" },
  { name: "Butter Naan", category: "Breads", calories: 310, protein: 8, carbs: 50, fats: 9, servingSize: "1 piece" },
  
  // Curries & Dals
  { name: "Yellow Moong Dal Tadka", category: "Curries & Dals", calories: 150, protein: 8, carbs: 22, fats: 4, servingSize: "1 bowl (150g)" },
  { name: "Dal Makhani", category: "Curries & Dals", calories: 250, protein: 9, carbs: 24, fats: 14, servingSize: "1 bowl (150g)" },
  { name: "Paneer Butter Masala", category: "Curries & Dals", calories: 320, protein: 14, carbs: 10, fats: 25, servingSize: "1 bowl (150g)" },
  { name: "Palak Paneer", category: "Curries & Dals", calories: 220, protein: 12, carbs: 8, fats: 16, servingSize: "1 bowl (150g)" },
  { name: "Mixed Vegetable Sabzi", category: "Curries & Dals", calories: 110, protein: 3, carbs: 15, fats: 5, servingSize: "1 bowl (150g)" },
  { name: "Allo Gobbi Sabzi", category: "Curries & Dals", calories: 130, protein: 3, carbs: 16, fats: 6, servingSize: "1 bowl (150g)" },
  { name: "Chicken Tikka Masala", category: "Curries & Dals", calories: 340, protein: 28, carbs: 12, fats: 20, servingSize: "1 bowl (180g)" },
  { name: "Egg Bhurji (2 Eggs)", category: "Curries & Dals", calories: 190, protein: 14, carbs: 3, fats: 14, servingSize: "1 plate" },
  { name: "Chana Masala (Chickpeas curry)", category: "Curries & Dals", calories: 180, protein: 7, carbs: 28, fats: 5, servingSize: "1 bowl (150g)" },

  // Rice & Biryani
  { name: "Cooked Basmati Rice (Plain)", category: "Rice & Biryani", calories: 160, protein: 3.5, carbs: 35, fats: 0.5, servingSize: "1 medium bowl (120g)" },
  { name: "Jeera Rice", category: "Rice & Biryani", calories: 190, protein: 4, carbs: 36, fats: 3.5, servingSize: "1 medium bowl (120g)" },
  { name: "Vegetable Biryani", category: "Rice & Biryani", calories: 290, protein: 7, carbs: 50, fats: 8, servingSize: "1 plate (200g)" },
  { name: "Chicken Biryani", category: "Rice & Biryani", calories: 380, protein: 22, carbs: 54, fats: 10, servingSize: "1 plate (250g)" },
  { name: "Khichdi (Moong Dal & Rice)", category: "Rice & Biryani", calories: 180, protein: 6, carbs: 34, fats: 2.5, servingSize: "1 bowl (200g)" },

  // Breakfast & Snacks
  { name: "Idli (With Sambar & Chutney)", category: "Breakfast & Snacks", calories: 180, protein: 5, carbs: 36, fats: 2, servingSize: "2 idlis" },
  { name: "Masala Dosa (With Sambar)", category: "Breakfast & Snacks", calories: 280, protein: 6, carbs: 48, fats: 8, servingSize: "1 piece" },
  { name: "Plain Dosa", category: "Breakfast & Snacks", calories: 140, protein: 3, carbs: 26, fats: 3, servingSize: "1 piece" },
  { name: "Poha (With peanuts & onions)", category: "Breakfast & Snacks", calories: 220, protein: 5, carbs: 38, fats: 6, servingSize: "1 plate (150g)" },
  { name: "Upma (Suji)", category: "Breakfast & Snacks", calories: 210, protein: 4, carbs: 35, fats: 6, servingSize: "1 plate (150g)" },
  { name: "Samosa (Medium size)", category: "Breakfast & Snacks", calories: 250, protein: 4, carbs: 32, fats: 12, servingSize: "1 piece" },
  { name: "Dhokla", category: "Breakfast & Snacks", calories: 160, protein: 6, carbs: 24, fats: 4, servingSize: "3 pieces (100g)" },
  { name: "Boiled Eggs (Two)", category: "Breakfast & Snacks", calories: 155, protein: 13, carbs: 1, fats: 11, servingSize: "2 pieces" },

  // Desserts
  { name: "Gulab Jamun", category: "Desserts", calories: 150, protein: 2, carbs: 24, fats: 5.5, servingSize: "1 piece" },
  { name: "Kheer / Rice Pudding", category: "Desserts", calories: 210, protein: 5, carbs: 34, fats: 6, servingSize: "1 small bowl (100g)" },
  { name: "Gajar Ka Halwa", category: "Desserts", calories: 280, protein: 4, carbs: 38, fats: 12, servingSize: "1 small bowl (100g)" },

  // Beverages
  { name: "Masala Chai (With milk & sugar)", category: "Beverages", calories: 90, protein: 2, carbs: 15, fats: 2.5, servingSize: "1 cup (150ml)" },
  { name: "Filter Coffee (With milk & sugar)", category: "Beverages", calories: 95, protein: 2, carbs: 16, fats: 2.5, servingSize: "1 cup (150ml)" },
  { name: "Sweet Lassi", category: "Beverages", calories: 200, protein: 5, carbs: 30, fats: 6, servingSize: "1 glass (250ml)" },
  { name: "Buttermilk (Chaas - Salted)", category: "Beverages", calories: 45, protein: 2.5, carbs: 4.5, fats: 1.5, servingSize: "1 glass (250ml)" }
];
