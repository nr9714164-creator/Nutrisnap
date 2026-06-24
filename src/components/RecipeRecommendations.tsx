import { useState } from "react";
import { FoodItem, RecipeSuggestion, MealType } from "../types";
import { Sparkles, Clock, ChefHat, Check, ChevronDown, ChevronUp, RefreshCw, Plus } from "lucide-react";

interface RecipeRecommendationsProps {
  foodItems: FoodItem[];
  targets: { calories: number; protein: number; carbs: number; fats: number };
  onAddFood: (food: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    servingSize: string;
    mealType: MealType;
  }) => void;
}

export default function RecipeRecommendations({
  foodItems,
  targets,
  onAddFood,
}: RecipeRecommendationsProps) {
  const [recipes, setRecipes] = useState<RecipeSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loggedIndices, setLoggedIndices] = useState<number[]>([]);

  const fetchRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    setExpandedIndex(null);
    setLoggedIndices([]);
    try {
      const response = await fetch("/api/recipe-tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consumedToday: foodItems,
          targets: targets,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to connect to AI recipe server.");
      }

      const data = await response.json();
      setRecipes(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load recipe suggestions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleLogRecipe = (recipe: RecipeSuggestion, index: number) => {
    onAddFood({
      name: recipe.name,
      calories: recipe.calories,
      protein: recipe.protein,
      carbs: recipe.carbs,
      fats: recipe.fats,
      servingSize: "1 portion",
      mealType: "Snack", // Default log to Snacking or next meal
    });
    setLoggedIndices([...loggedIndices, index]);
  };

  return (
    <div id="recipe-recommendations-section" className="relative bg-[#0e0c21]/40 border border-fuchsia-500/15 hover:border-fuchsia-500/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(217,70,239,0.03)] space-y-6 transition-all duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2 font-outfit uppercase tracking-wider">
            <Sparkles className="w-5 h-5 text-fuchsia-400 animate-pulse" /> Chef Gemini Hacks 🤖🍳
          </h2>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">
            Tailored everyday Indian cooking ideas based on your target macros
          </p>
        </div>
        <button
          onClick={fetchRecommendations}
          disabled={isLoading}
          className="bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950 hover:from-fuchsia-400 hover:to-pink-400 text-xs font-black py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.25)] shrink-0 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          {recipes.length > 0 ? "RE-ROLL DIET IDEAS" : "GET RECIPE HACKS"}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-200 text-xs font-semibold">
          {error}
        </div>
      )}

      {/* Loading State with pulsing animation */}
      {isLoading && (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500 to-cyan-500 rounded-full animate-ping opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500 to-cyan-500 rounded-full blur-md opacity-30 animate-pulse" />
            <div className="w-16 h-16 rounded-full bg-[#070512] flex items-center justify-center border border-fuchsia-500/30">
              <ChefHat className="w-8 h-8 text-fuchsia-400" />
            </div>
          </div>
          <div>
            <p className="text-sm font-black text-white font-outfit uppercase tracking-wider">Chef Gemini is cooking... 🧑‍🍳</p>
            <p className="text-[10px] text-slate-400 mt-1.5 max-w-[340px] mx-auto leading-relaxed">
              Analyzing remaining fats, carbs, and proteins. Pulling popular healthy recipe blueprints for high-vibe Indian plates.
            </p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && recipes.length === 0 && !error && (
        <div className="py-10 text-center text-xs text-slate-400 bg-slate-950/40 border border-slate-900 rounded-2xl p-6">
          <ChefHat className="w-10 h-10 mx-auto text-slate-600 mb-3" />
          <p className="text-white font-black text-sm uppercase tracking-wide font-outfit">Need a healthy snack blueprint?</p>
          <p className="text-[10px] text-slate-400 max-w-[420px] mx-auto leading-relaxed mb-5 mt-1">
            Tap below to scan your logs. Chef Gemini will calculate your current target deficits and suggest tasty everyday combinations with quick instructions.
          </p>
          <button
            onClick={fetchRecommendations}
            className="bg-slate-900 hover:bg-slate-800 text-fuchsia-400 border border-fuchsia-500/20 hover:border-fuchsia-500/40 text-xs font-black py-2.5 px-5 rounded-xl transition-all duration-300 cursor-pointer shadow-md"
          >
            ASK CHEF GEMINI (NO CAP!)
          </button>
        </div>
      )}

      {/* Recipe list */}
      {!isLoading && recipes.length > 0 && (
        <div className="space-y-4">
          {recipes.map((recipe, index) => {
            const isExpanded = expandedIndex === index;
            const isLogged = loggedIndices.includes(index);

            return (
              <div
                key={index}
                className="border border-slate-800/80 rounded-2xl bg-slate-950/40 overflow-hidden hover:border-slate-700/80 transition-all duration-300"
              >
                {/* Accordion Trigger Header */}
                <div
                  onClick={() => toggleExpand(index)}
                  className="px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/40 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-cyan-500 text-slate-950 flex items-center justify-center flex-shrink-0 font-black text-sm font-outfit shadow-md">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-white uppercase tracking-wider">{recipe.name}</h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                        <span className="flex items-center gap-1 font-semibold text-slate-400">
                          <Clock className="w-3 h-3 text-fuchsia-500" /> {recipe.prepTime}
                        </span>
                        <span>&bull;</span>
                        <span className="font-black text-cyan-400">{recipe.calories} kcal</span>
                      </div>
                    </div>
                  </div>

                  {/* Micro macro counts */}
                  <div className="flex items-center justify-between md:justify-end gap-3 border-t border-slate-900 pt-3 md:pt-0 md:border-t-0">
                    <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider">
                      <span className="bg-fuchsia-500/10 px-2 py-0.5 rounded-lg text-fuchsia-400 border border-fuchsia-500/10">P: {recipe.protein}g</span>
                      <span className="bg-cyan-500/10 px-2 py-0.5 rounded-lg text-cyan-400 border border-cyan-500/10">C: {recipe.carbs}g</span>
                      <span className="bg-amber-500/10 px-2 py-0.5 rounded-lg text-amber-400 border border-amber-500/10">F: {recipe.fats}g</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isLogged) handleLogRecipe(recipe, index);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition duration-300 cursor-pointer ${
                          isLogged
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                            : "bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800"
                        }`}
                      >
                        {isLogged ? (
                          <span className="flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" /> Logged
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> Log
                          </span>
                        )}
                      </button>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Accordion Body Details */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-3 border-t border-slate-900 bg-[#070512]/60 space-y-4">
                    {/* Why Recommended Card */}
                    <div className="bg-gradient-to-r from-purple-950/30 to-transparent border-l-4 border-fuchsia-500 rounded-r-xl p-3 text-xs text-slate-300 leading-relaxed font-medium">
                      <strong className="text-fuchsia-400 block font-black uppercase tracking-wider text-[9px] mb-1">CHEF GEMINI REVIEW:</strong>
                      {recipe.whyRecommended}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Ingredients */}
                      <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                        <h4 className="text-[9px] text-fuchsia-400 font-black uppercase tracking-wider mb-2.5">Ingredients Required</h4>
                        <ul className="space-y-2">
                          {recipe.ingredients.map((ing, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 leading-normal font-medium">
                              <span className="text-fuchsia-500 flex-shrink-0 mt-0.5">&bull;</span>
                              <span>{ing}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Instructions */}
                      <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                        <h4 className="text-[9px] text-cyan-400 font-black uppercase tracking-wider mb-2.5">How to Assemble</h4>
                        <ol className="space-y-2.5">
                          {recipe.instructions.map((step, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex gap-2 leading-relaxed font-medium">
                              <strong className="text-cyan-400 flex-shrink-0">{idx + 1}.</strong>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
