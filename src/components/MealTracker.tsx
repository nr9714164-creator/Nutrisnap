import { FoodItem, MealType } from "../types";
import { Trash2, Coffee, Utensils, Moon, Candy, Clock, Plus, BookOpen } from "lucide-react";

interface MealTrackerProps {
  foodItems: FoodItem[];
  onRemoveFood: (id: string) => void;
  onOpenPhotoAnalyzer: () => void;
}

export default function MealTracker({ foodItems, onRemoveFood, onOpenPhotoAnalyzer }: MealTrackerProps) {
  const mealCategories: { type: MealType; label: string; icon: any; color: string }[] = [
    { type: "Breakfast", label: "Morning Fuel 🥞", icon: Coffee, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { type: "Lunch", label: "Noontime Loading 🍛", icon: Utensils, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { type: "Dinner", label: "Sunset Feast 🍽️", icon: Moon, color: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20" },
    { type: "Snack", label: "Drip Snacks & Sips 🥤", icon: Candy, color: "text-lime-400 bg-lime-500/10 border-lime-500/20" },
  ];

  // Group items by meal types
  const groupedMeals = mealCategories.map((cat) => {
    const items = foodItems.filter((item) => item.mealType === cat.type);
    
    // Calculate subtotals
    const subCalories = items.reduce((sum, item) => sum + item.calories, 0);
    const subProtein = items.reduce((sum, item) => sum + item.protein, 0);
    const subCarbs = items.reduce((sum, item) => sum + item.carbs, 0);
    const subFats = items.reduce((sum, item) => sum + item.fats, 0);

    return {
      ...cat,
      items,
      subCalories,
      subProtein,
      subCarbs,
      subFats,
    };
  });

  return (
    <div id="meal-tracker-section" className="relative bg-[#0e0c21]/40 border border-fuchsia-500/15 hover:border-fuchsia-500/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(217,70,239,0.03)] space-y-6 transition-all duration-500">
      <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
        <div>
          <h2 className="text-base font-black text-white flex items-center gap-2 font-outfit uppercase tracking-wider">
            <BookOpen className="w-5 h-5 text-fuchsia-400" /> Aahaar Logbook
          </h2>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Daily macro breakdown split by meal</p>
        </div>
        <button
          onClick={onOpenPhotoAnalyzer}
          className="bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950 hover:from-fuchsia-400 hover:to-pink-400 text-xs font-black py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(217,70,239,0.25)] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> Log Meal Camera
        </button>
      </div>

      <div className="space-y-6">
        {groupedMeals.map((cat) => (
          <div
            key={cat.type}
            className="border border-slate-800/80 bg-slate-950/40 rounded-2xl overflow-hidden hover:border-slate-700/80 transition-all duration-300"
          >
            {/* Category Header with subtotals */}
            <div className="bg-slate-950/75 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${cat.color} shadow-inner`}>
                  <cat.icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider font-outfit">{cat.label}</h3>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">
                    {cat.items.length} {cat.items.length === 1 ? "dish" : "dishes"} calibrated
                  </span>
                </div>
              </div>

              {/* Subtotal indicators with glowing backgrounds */}
              <div className="flex items-center gap-4 self-start md:self-auto bg-[#070512] px-4 py-2 rounded-xl border border-slate-900">
                <div className="text-right border-r border-slate-800 pr-3">
                  <span className="text-[8px] text-slate-400 block uppercase font-black">Calories</span>
                  <strong className="text-sm text-cyan-400 font-black font-outfit">{cat.subCalories} kcal</strong>
                </div>
                <div className="text-center">
                  <span className="text-[8px] text-slate-400 block uppercase font-black">Prot</span>
                  <strong className="text-xs text-fuchsia-400 font-black block">{cat.subProtein}g</strong>
                </div>
                <div className="text-center">
                  <span className="text-[8px] text-slate-400 block uppercase font-black">Carbs</span>
                  <strong className="text-xs text-cyan-400 font-black block">{cat.subCarbs}g</strong>
                </div>
                <div className="text-center">
                  <span className="text-[8px] text-slate-400 block uppercase font-black">Fats</span>
                  <strong className="text-xs text-amber-400 font-black block">{cat.subFats}g</strong>
                </div>
              </div>
            </div>

            {/* Category Items List */}
            <div className="divide-y divide-slate-900 bg-slate-950/20">
              {cat.items.length > 0 ? (
                cat.items.map((item) => (
                  <div
                    key={item.id}
                    className="px-5 py-4 flex justify-between items-center hover:bg-slate-900/40 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {item.imageUrl ? (
                        <div className="w-11 h-11 rounded-xl overflow-hidden border border-fuchsia-500/20 flex-shrink-0 shadow-md">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#070512] border border-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0">
                          <Utensils className="w-4.5 h-4.5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-black text-white truncate">{item.name}</p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1 font-bold">
                          <span className="text-slate-400">{item.servingSize}</span>
                          <span>&bull;</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-fuchsia-500" />
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="text-right">
                        <span className="text-xs font-black text-white block font-outfit">{item.calories} kcal</span>
                        <span className="text-[9px] text-slate-400 font-bold">
                          P:{item.protein}g C:{item.carbs}g F:{item.fats}g
                        </span>
                      </div>
                      <button
                        onClick={() => onRemoveFood(item.id)}
                        className="text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 p-2 rounded-xl transition duration-300 cursor-pointer"
                        title="Delete meal entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-8 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-1 bg-slate-950/10">
                  <p className="font-bold text-slate-400">Empty plate here! 🍽️</p>
                  <p className="text-[10px] text-slate-600">No dishes logged for this meal yet today.</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
