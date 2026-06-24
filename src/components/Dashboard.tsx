import React, { useState, useMemo } from "react";
import { FoodItem, MealType } from "../types";
import { INDIAN_FOOD_PRESETS, IndianFoodPreset } from "../data/indianFoods";
import { Flame, Droplet, Plus, Search, Apple, RefreshCw, AlertCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  foodItems: FoodItem[];
  onAddFood: (food: Omit<FoodItem, "id" | "timestamp">) => void;
  onRemoveFood: (id: string) => void;
  targets: { calories: number; protein: number; carbs: number; fats: number };
  onOpenPhotoAnalyzer: () => void;
}

export default function Dashboard({
  foodItems,
  onAddFood,
  onRemoveFood,
  targets,
  onOpenPhotoAnalyzer,
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPreset, setSelectedPreset] = useState<IndianFoodPreset | null>(null);
  const [mealType, setMealType] = useState<MealType>("Breakfast");
  const [waterGlasses, setWaterGlasses] = useState(0);

  // Manual fast input form
  const [customName, setCustomName] = useState("");
  const [customCalories, setCustomCalories] = useState("");
  const [customProtein, setCustomProtein] = useState("");
  const [customCarbs, setCustomCarbs] = useState("");
  const [customFats, setCustomFats] = useState("");
  const [isAddingCustom, setIsAddingCustom] = useState(false);

  // Calculate stats
  const stats = useMemo(() => {
    let cal = 0;
    let prot = 0;
    let carbs = 0;
    let fats = 0;
    foodItems.forEach((f) => {
      cal += f.calories;
      prot += f.protein;
      carbs += f.carbs;
      fats += f.fats;
    });
    return {
      calories: cal,
      protein: prot,
      carbs: carbs,
      fats: fats,
    };
  }, [foodItems]);

  const filteredPresets = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return INDIAN_FOOD_PRESETS.filter((preset) =>
      preset.name.toLowerCase().includes(query) ||
      preset.category.toLowerCase().includes(query)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleAddPreset = (preset: IndianFoodPreset) => {
    onAddFood({
      name: preset.name,
      calories: preset.calories,
      protein: preset.protein,
      carbs: preset.carbs,
      fats: preset.fats,
      servingSize: preset.servingSize,
      mealType: mealType,
    });
    setSearchQuery("");
    setSelectedPreset(null);
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName || !customCalories) return;
    onAddFood({
      name: customName,
      calories: parseInt(customCalories) || 0,
      protein: parseInt(customProtein) || 0,
      carbs: parseInt(customCarbs) || 0,
      fats: parseInt(customFats) || 0,
      servingSize: "1 serving",
      mealType: mealType,
    });
    setCustomName("");
    setCustomCalories("");
    setCustomProtein("");
    setCustomCarbs("");
    setCustomFats("");
    setIsAddingCustom(false);
  };

  // SVG circular calculations
  const calPercent = Math.min(100, (stats.calories / targets.calories) * 100);
  const strokeDashoffset = 440 - (440 * calPercent) / 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Target & Real-time Progress Card */}
      <div id="target-progress-card" className="relative group bg-[#0e0c21]/40 border border-fuchsia-500/15 hover:border-fuchsia-500/30 rounded-3xl p-6 flex flex-col items-center justify-center overflow-hidden transition-all duration-500 shadow-[0_0_30px_rgba(217,70,239,0.03)] lg:col-span-1">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-fuchsia-500/10 to-transparent rounded-full pointer-events-none blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full pointer-events-none blur-2xl" />

        <h3 className="text-fuchsia-300 font-extrabold text-xs uppercase tracking-widest mb-6 flex items-center gap-2 self-start font-outfit">
          <Flame className="w-4 h-4 text-pink-500 animate-bounce" /> AURA ENERGY STATUS
        </h3>

        {/* Circular Progress Ring with dynamic glow */}
        <div className="relative flex items-center justify-center w-52 h-52 mb-6">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Circle */}
            <circle
              cx="104"
              cy="104"
              r="72"
              className="stroke-slate-900 fill-none"
              strokeWidth="12"
            />
            {/* Glowing Neon Progress Ring */}
            <circle
              cx="104"
              cy="104"
              r="72"
              className="stroke-cyan-400 transition-all duration-1000 ease-out fill-none"
              strokeWidth="12"
              strokeDasharray="452"
              strokeDashoffset={452 - (452 * calPercent) / 100}
              strokeLinecap="round"
              style={{
                filter: "drop-shadow(0px 0px 8px rgba(34, 211, 238, 0.6))"
              }}
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-5xl font-black text-white font-outfit tracking-tighter neon-text-cyan">
              {stats.calories}
            </span>
            <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-extrabold">
              / {targets.calories} kcal
            </span>
            <span className="text-[10px] text-cyan-400 font-black bg-cyan-500/10 px-3 py-1 rounded-full mt-3 border border-cyan-500/20 uppercase tracking-wider">
              {Math.round(calPercent)}% Eaten
            </span>
          </div>
        </div>

        {/* Calorie deficit info with funny Gen Z remarks */}
        <div className="text-center w-full bg-slate-950/60 border border-slate-900 rounded-2xl py-3 px-4">
          <p className="text-xs text-slate-300 font-semibold">
            {stats.calories > targets.calories ? (
              <span className="text-rose-400 flex items-center gap-1.5 justify-center font-black">
                <AlertCircle className="w-4 h-4" /> Limit Exceeded (+{stats.calories - targets.calories} kcal)
              </span>
            ) : (
              <span className="text-slate-300">
                Aura deficit: <strong className="text-cyan-400 text-sm font-black font-outfit">{targets.calories - stats.calories} kcal</strong> left. Keep cooking!
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Macronutrient Breakdowns */}
      <div id="macro-breakdown-card" className="relative bg-[#0e0c21]/40 border border-cyan-500/15 hover:border-cyan-500/30 rounded-3xl p-6 flex flex-col justify-between transition-all duration-500 shadow-[0_0_30px_rgba(6,182,212,0.03)] lg:col-span-1">
        <div>
          <h3 className="text-cyan-300 font-extrabold text-xs uppercase tracking-widest mb-6 flex items-center gap-2 font-outfit">
            <Apple className="w-4 h-4 text-cyan-400" /> FUEL CALIBRATION
          </h3>

          <div className="space-y-6">
            {/* Protein */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-200 font-extrabold flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_8px_#d946ef]" />
                  Protein (Muscle)
                </span>
                <span className="text-slate-300 font-medium">
                  <strong className="text-fuchsia-400 font-extrabold text-sm font-outfit">{stats.protein}g</strong> / {targets.protein}g
                </span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-900 p-[1px]">
                <div
                  className="bg-gradient-to-r from-fuchsia-600 to-pink-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(217,70,239,0.5)]"
                  style={{ width: `${Math.min(100, (stats.protein / targets.protein) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">
                <span>{Math.round((stats.protein * 4 / (stats.calories || 1)) * 100)}% aura calories</span>
                <span>{Math.max(0, targets.protein - stats.protein)}g to target</span>
              </div>
            </div>

            {/* Carbs */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-200 font-extrabold flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  Carbohydrates (Energy)
                </span>
                <span className="text-slate-300 font-medium">
                  <strong className="text-cyan-400 font-extrabold text-sm font-outfit">{stats.carbs}g</strong> / {targets.carbs}g
                </span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-900 p-[1px]">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                  style={{ width: `${Math.min(100, (stats.carbs / targets.carbs) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">
                <span>{Math.round((stats.carbs * 4 / (stats.calories || 1)) * 100)}% aura calories</span>
                <span>{Math.max(0, targets.carbs - stats.carbs)}g to target</span>
              </div>
            </div>

            {/* Fats */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-slate-200 font-extrabold flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                  Fats (Brain Glow)
                </span>
                <span className="text-slate-300 font-medium">
                  <strong className="text-amber-400 font-extrabold text-sm font-outfit">{stats.fats}g</strong> / {targets.fats}g
                </span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-900 p-[1px]">
                <div
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  style={{ width: `${Math.min(100, (stats.fats / targets.fats) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-500 mt-1.5 font-bold uppercase tracking-wider">
                <span>{Math.round((stats.fats * 9 / (stats.calories || 1)) * 100)}% aura calories</span>
                <span>{Math.max(0, targets.fats - stats.fats)}g to target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Water Log - Premium glass panel */}
        <div className="bg-[#070512] border border-cyan-500/20 hover:border-cyan-500/40 rounded-2xl p-4 mt-6 flex items-center justify-between transition-all duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              <Droplet className="w-5 h-5 fill-cyan-400 text-cyan-400" />
            </div>
            <div>
              <h4 className="text-xs text-white font-extrabold uppercase tracking-wide">Hydration Hype</h4>
              <p className="text-[9px] text-slate-400 font-medium">Target: 8 Cups (No cap water! 💧)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-cyan-400 font-outfit">{waterGlasses} / 8</span>
            <button
              onClick={() => setWaterGlasses((prev) => Math.min(12, prev + 1))}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-3 py-1.5 rounded-xl text-xs font-black transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              + DRIP
            </button>
            {waterGlasses > 0 && (
              <button
                onClick={() => setWaterGlasses(0)}
                className="text-slate-500 hover:text-rose-400 text-[10px] font-bold px-1 transition duration-200"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Manual log & preset finder */}
      <div id="quick-log-card" className="relative bg-[#0e0c21]/40 border border-purple-500/15 hover:border-purple-500/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(168,85,247,0.03)] lg:col-span-1 flex flex-col justify-between transition-all duration-500">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-purple-300 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 font-outfit">
              <Search className="w-4 h-4 text-purple-400" /> QUICK MEAL LOG
            </h3>
            <button
              onClick={() => setIsAddingCustom(!isAddingCustom)}
              className="text-fuchsia-400 hover:text-fuchsia-300 text-xs font-black flex items-center gap-1 transition"
            >
              {isAddingCustom ? "Use Presets 🍿" : "+ Custom Food 🍔"}
            </button>
          </div>

          {/* Quick Meal Type Selector - Neon pill buttons */}
          <div className="grid grid-cols-4 gap-1.5 mb-5 p-1 bg-slate-950/80 border border-slate-900 rounded-2xl">
            {(["Breakfast", "Lunch", "Dinner", "Snack"] as MealType[]).map((type) => (
              <button
                key={type}
                onClick={() => setMealType(type)}
                className={`py-1.5 text-[10px] uppercase tracking-wider rounded-xl font-black transition-all duration-300 cursor-pointer ${
                  mealType === type
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {!isAddingCustom ? (
            <div className="relative">
              <div className="relative flex items-center bg-slate-950/90 border border-slate-800 rounded-2xl px-3.5 py-2.5 text-slate-300 focus-within:border-fuchsia-500/50 transition duration-300 shadow-inner">
                <Search className="w-4 h-4 text-slate-500 mr-2" />
                <input
                  type="text"
                  placeholder="Type any food: roti, paneer, biryani..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-sm w-full focus:outline-none placeholder-slate-600 text-white font-medium"
                />
              </div>

              {/* Suggestions dropdown */}
              {searchQuery.trim() && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-950 border border-purple-500/20 rounded-2xl shadow-2xl z-20 overflow-hidden divide-y divide-slate-900">
                  {filteredPresets.length > 0 ? (
                    filteredPresets.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => setSelectedPreset(preset)}
                        className="w-full text-left px-4 py-3 hover:bg-purple-950/20 transition flex justify-between items-center"
                      >
                        <div>
                          <p className="text-xs font-black text-white">{preset.name}</p>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                            {preset.servingSize} &bull; {preset.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-extrabold text-cyan-400">{preset.calories} kcal</span>
                          <p className="text-[9px] text-slate-500 font-bold">P:{preset.protein}g C:{preset.carbs}g F:{preset.fats}g</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-400 flex flex-col gap-1.5">
                      <p>No food matches found.</p>
                      <button
                        onClick={() => {
                          setCustomName(searchQuery);
                          setIsAddingCustom(true);
                        }}
                        className="text-xs text-fuchsia-400 hover:underline font-black text-left"
                      >
                        + Add and log "{searchQuery}" as custom food
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Selected Preset Details & Logger */}
              {selectedPreset && (
                <div className="bg-[#120f2c]/70 border border-fuchsia-500/20 rounded-2xl p-4 mt-4 relative">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wide">{selectedPreset.name}</h4>
                      <p className="text-[9px] text-fuchsia-400 font-black bg-fuchsia-500/10 px-2 py-0.5 rounded-full inline-block mt-1 border border-fuchsia-500/10">
                        ADD TO {mealType.toUpperCase()}
                      </p>
                    </div>
                    <span className="text-sm font-black text-cyan-400 font-outfit">{selectedPreset.calories} kcal</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3 text-center text-[10px] text-slate-400 py-2.5 border-y border-slate-800/60">
                    <div>
                      <span className="block font-black text-fuchsia-400 text-xs">{selectedPreset.protein}g</span>
                      <span>Protein</span>
                    </div>
                    <div>
                      <span className="block font-black text-cyan-400 text-xs">{selectedPreset.carbs}g</span>
                      <span>Carbs</span>
                    </div>
                    <div>
                      <span className="block font-black text-amber-400 text-xs">{selectedPreset.fats}g</span>
                      <span>Fats</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleAddPreset(selectedPreset)}
                      className="flex-1 bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-500 hover:to-pink-500 text-white text-xs font-black py-2.5 px-4 rounded-xl flex items-center justify-center gap-1 transition shadow-[0_0_15px_rgba(217,70,239,0.3)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> LOG THIS PLATE
                    </button>
                    <button
                      onClick={() => setSelectedPreset(null)}
                      className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold py-2.5 px-3 rounded-xl transition cursor-pointer"
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleAddCustom} className="space-y-3.5 mt-1">
              <div>
                <label className="block text-[9px] text-slate-400 font-black mb-1 uppercase tracking-wider">Food Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grandma's Spiced Paneer Paratha"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-white font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] text-slate-400 font-black mb-1 uppercase tracking-wider">Calories (kcal)</label>
                  <input
                    type="number"
                    required
                    placeholder="340"
                    value={customCalories}
                    onChange={(e) => setCustomCalories(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-400 font-black mb-1 uppercase tracking-wider">Protein (g)</label>
                  <input
                    type="number"
                    placeholder="14"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-white font-semibold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] text-slate-400 font-black mb-1 uppercase tracking-wider">Carbs (g)</label>
                  <input
                    type="number"
                    placeholder="28"
                    value={customCarbs}
                    onChange={(e) => setCustomCarbs(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-white font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-400 font-black mb-1 uppercase tracking-wider">Fats (g)</label>
                  <input
                    type="number"
                    placeholder="10"
                    value={customFats}
                    onChange={(e) => setCustomFats(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-white font-semibold"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-black py-2.5 rounded-xl transition shadow-[0_0_15px_rgba(147,51,234,0.3)] cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
              >
                LOG CUSTOM INGREDIENTS
              </button>
            </form>
          )}
        </div>

        {/* Dynamic Snap Assistant Callout */}
        <div className="mt-6 p-4.5 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/10 to-transparent border border-fuchsia-500/20 rounded-2xl relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-fuchsia-500/10 rounded-full blur-xl group-hover:scale-150 transition-all duration-500 pointer-events-none" />
          <div className="flex gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-pink-500 flex items-center justify-center text-white flex-shrink-0 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
              <Sparkles className="w-5 h-5 animate-spin-slow text-slate-950" />
            </div>
            <div>
              <h4 className="text-xs text-white font-black uppercase tracking-wide">Instant Plate Scanner</h4>
              <p className="text-[10px] text-slate-300 leading-relaxed mb-2">
                Have a plate of food but don't want to search? Take a live snap or drop an image. Our AI estimates macros instantly.
              </p>
              <button
                onClick={onOpenPhotoAnalyzer}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-black flex items-center gap-1 transition uppercase tracking-wider"
              >
                Launch Snap Camera &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
