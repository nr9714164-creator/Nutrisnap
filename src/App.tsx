import { useState, useEffect } from "react";
import { FoodItem, MealType } from "./types";
import Dashboard from "./components/Dashboard";
import MealTracker from "./components/MealTracker";
import RecipeRecommendations from "./components/RecipeRecommendations";
import TargetConfig from "./components/TargetConfig";
import PhotoAnalyzer from "./components/PhotoAnalyzer";
import {
  Flame,
  Camera,
  UtensilsCrossed,
  Sparkles,
  Sliders,
  TrendingUp,
  Apple,
  Grid
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Seed data to give a beautiful pre-populated state on first load
const SEED_FOODS: FoodItem[] = [
  {
    id: "seed-1",
    name: "Yellow Moong Dal Tadka",
    calories: 150,
    protein: 8,
    carbs: 22,
    fats: 4,
    servingSize: "1 bowl (150g)",
    mealType: "Breakfast",
    timestamp: new Date(new Date().setHours(9, 15, 0, 0)).toISOString(),
  },
  {
    id: "seed-2",
    name: "Roti / Phulka (With Ghee)",
    calories: 120,
    protein: 3,
    carbs: 18,
    fats: 4.5,
    servingSize: "1 piece",
    mealType: "Breakfast",
    timestamp: new Date(new Date().setHours(9, 20, 0, 0)).toISOString(),
  },
  {
    id: "seed-3",
    name: "Paneer Butter Masala",
    calories: 320,
    protein: 14,
    carbs: 10,
    fats: 25,
    servingSize: "1 bowl (150g)",
    mealType: "Lunch",
    timestamp: new Date(new Date().setHours(13, 30, 0, 0)).toISOString(),
  },
  {
    id: "seed-4",
    name: "Cooked Basmati Rice (Plain)",
    calories: 160,
    protein: 3.5,
    carbs: 35,
    fats: 0.5,
    servingSize: "1 bowl (120g)",
    mealType: "Lunch",
    timestamp: new Date(new Date().setHours(13, 35, 0, 0)).toISOString(),
  }
];

const DEFAULT_TARGETS = {
  calories: 2000,
  protein: 65,
  carbs: 240,
  fats: 65,
};

type TabType = "dashboard" | "diary" | "recipes" | "settings";

export default function App() {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [targets, setTargets] = useState(DEFAULT_TARGETS);
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [isPhotoAnalyzerOpen, setIsPhotoAnalyzerOpen] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedFoods = localStorage.getItem("nutrisnap_foods");
    const savedTargets = localStorage.getItem("nutrisnap_targets");

    if (savedFoods) {
      setFoodItems(JSON.parse(savedFoods));
    } else {
      setFoodItems(SEED_FOODS);
      localStorage.setItem("nutrisnap_foods", JSON.stringify(SEED_FOODS));
    }

    if (savedTargets) {
      setTargets(JSON.parse(savedTargets));
    }
  }, []);

  // Save to local storage helper
  const saveFoods = (items: FoodItem[]) => {
    setFoodItems(items);
    localStorage.setItem("nutrisnap_foods", JSON.stringify(items));
  };

  const handleAddFood = (food: Omit<FoodItem, "id" | "timestamp">) => {
    const newFood: FoodItem = {
      ...food,
      id: "food-" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    const updated = [newFood, ...foodItems];
    saveFoods(updated);
  };

  const handleRemoveFood = (id: string) => {
    const updated = foodItems.filter((item) => item.id !== id);
    saveFoods(updated);
  };

  const handleUpdateTargets = (newTargets: typeof DEFAULT_TARGETS) => {
    setTargets(newTargets);
    localStorage.setItem("nutrisnap_targets", JSON.stringify(newTargets));
  };

  return (
    <div className="min-h-screen bg-[#070512] font-sans text-slate-100 flex flex-col relative overflow-x-hidden">
      {/* Neo-Vibrant Cyber Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-fuchsia-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-100px] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[10%] w-[450px] h-[450px] bg-lime-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Glossy Translucent Header with Holographic Accents */}
      <header className="sticky top-0 bg-[#070512]/70 backdrop-blur-xl border-b border-fuchsia-500/10 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 via-purple-600 to-cyan-500 p-[2px] shadow-[0_0_20px_rgba(217,70,239,0.3)] animate-pulse">
              <div className="w-full h-full bg-[#070512] rounded-[10px] flex items-center justify-center text-white">
                <Apple className="w-5 h-5 text-fuchsia-400 fill-fuchsia-400" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-extrabold font-outfit text-white tracking-tight flex items-center gap-1.5">
                NUTRISNAP <span className="text-[10px] bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">AI</span>
              </h1>
              <p className="text-[9px] text-fuchsia-300 font-bold uppercase tracking-widest neon-text-pink">Aura Macro Calibration ⚡</p>
            </div>
          </div>

          {/* Quick Snap Action on Top */}
          <button
            onClick={() => setIsPhotoAnalyzerOpen(true)}
            className="relative group bg-gradient-to-r from-fuchsia-500 via-pink-500 to-cyan-500 text-slate-950 text-xs font-black px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-[0_0_25px_rgba(217,70,239,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-80 transition duration-500" />
            <Camera className="w-4 h-4 text-slate-950 stroke-[2.5]" />
            <span className="relative text-slate-950 font-outfit">SNAP PLATE</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Gen Z Banner Box */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-950/40 via-slate-900/40 to-[#070512]/60 border border-fuchsia-500/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_0_30px_rgba(217,70,239,0.03)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full pointer-events-none blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-fuchsia-500/10 to-transparent rounded-full pointer-events-none blur-3xl" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-fuchsia-500/10 rounded-full border border-fuchsia-500/20 text-fuchsia-300 text-[10px] font-bold tracking-wider uppercase mb-3 animate-bounce">
              <Sparkles className="w-3 h-3 text-fuchsia-400" /> No Cap Diet Tracker
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white font-outfit tracking-tight">
              Aahaar Fuel Center
            </h2>
            <p className="text-xs text-slate-300 mt-2 max-w-xl leading-relaxed font-medium">
              Take photos of your <span className="text-fuchsia-400 font-bold underline decoration-fuchsia-400 decoration-2">samosas, rotis, or protein bowls</span>. Our hyper-precise AI estimates cooking macros in real-time, instantly tracking your progress.
            </p>
          </div>
          <div className="flex items-center gap-6 bg-slate-950/60 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-800/80 w-full md:w-auto relative z-10">
            <div className="text-left">
              <span className="text-[10px] text-fuchsia-400 uppercase tracking-widest font-black">Meals Logged</span>
              <p className="text-xl text-white font-black mt-1 font-outfit">{foodItems.length} items</p>
            </div>
            <div className="w-[1px] h-10 bg-slate-800" />
            <div className="text-left">
              <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-black">Hydration Goal</span>
              <p className="text-xl text-white font-black mt-1 font-outfit">Hype Rate 100%</p>
            </div>
          </div>
        </div>

        {/* View Selection Tabs - Gen Z Neo brutalism pills */}
        <div className="flex bg-slate-950/80 p-1.5 border border-slate-800/80 rounded-2xl w-full overflow-x-auto whitespace-nowrap scrollbar-none gap-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white shadow-[0_0_15px_rgba(217,70,239,0.35)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Grid className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("diary")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === "diary"
                ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            Aahaar Diary ({foodItems.length})
          </button>
          <button
            onClick={() => setActiveTab("recipes")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === "recipes"
                ? "bg-gradient-to-r from-lime-500 to-emerald-600 text-slate-950 shadow-[0_0_15px_rgba(132,204,22,0.35)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Chef Gemini Hacks
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              activeTab === "settings"
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.35)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Sliders className="w-4 h-4" />
            Goals
          </button>
        </div>

        {/* Content Stages */}
        <div className="min-h-[400px]">
          {activeTab === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Dashboard
                foodItems={foodItems}
                onAddFood={handleAddFood}
                onRemoveFood={handleRemoveFood}
                targets={targets}
                onOpenPhotoAnalyzer={() => setIsPhotoAnalyzerOpen(true)}
              />
            </motion.div>
          )}

          {activeTab === "diary" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <MealTracker
                foodItems={foodItems}
                onRemoveFood={handleRemoveFood}
                onOpenPhotoAnalyzer={() => setIsPhotoAnalyzerOpen(true)}
              />
            </motion.div>
          )}

          {activeTab === "recipes" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <RecipeRecommendations
                foodItems={foodItems}
                targets={targets}
                onAddFood={handleAddFood}
              />
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <TargetConfig
                targets={targets}
                onUpdateTargets={handleUpdateTargets}
              />
            </motion.div>
          )}
        </div>
      </main>

      {/* Photo Analyzer Modal */}
      {isPhotoAnalyzerOpen && (
        <PhotoAnalyzer
          onAddFood={handleAddFood}
          onClose={() => setIsPhotoAnalyzerOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#070512] py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">
            NutriSnap AI &bull; No cap, just real-time macro insights
          </p>
          <p className="text-[9px] text-fuchsia-500/70 font-semibold uppercase tracking-wider">
            Powered by Gemini 3.5 Flash &bull; Made for Gen Z Healthy eating
          </p>
        </div>
      </footer>
    </div>
  );
}
