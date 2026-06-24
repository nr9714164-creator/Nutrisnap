import React, { useState } from "react";
import { Scale, Check, Save } from "lucide-react";

interface TargetConfigProps {
  targets: { calories: number; protein: number; carbs: number; fats: number };
  onUpdateTargets: (newTargets: { calories: number; protein: number; carbs: number; fats: number }) => void;
}

export default function TargetConfig({ targets, onUpdateTargets }: TargetConfigProps) {
  const [calories, setCalories] = useState(targets.calories.toString());
  const [protein, setProtein] = useState(targets.protein.toString());
  const [carbs, setCarbs] = useState(targets.carbs.toString());
  const [fats, setFats] = useState(targets.fats.toString());
  const [showNotification, setShowNotification] = useState(false);

  const presets = [
    {
      name: "Balanced Core 🍎",
      desc: "Everyday active life",
      calories: 2000,
      protein: 65,
      carbs: 240,
      fats: 65,
    },
    {
      name: "Desi Shred 🏋️",
      desc: "Weight loss, lean focus",
      calories: 1600,
      protein: 80,
      carbs: 170,
      fats: 45,
    },
    {
      name: "Desi Bulk 🥛",
      desc: "High protein mass gainer",
      calories: 2500,
      protein: 115,
      carbs: 300,
      fats: 70,
    },
  ];

  const applyPreset = (p: typeof presets[0]) => {
    setCalories(p.calories.toString());
    setProtein(p.protein.toString());
    setCarbs(p.carbs.toString());
    setFats(p.fats.toString());

    onUpdateTargets({
      calories: p.calories,
      protein: p.protein,
      carbs: p.carbs,
      fats: p.fats,
    });

    triggerNotification();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateTargets({
      calories: parseInt(calories) || 2000,
      protein: parseInt(protein) || 60,
      carbs: parseInt(carbs) || 250,
      fats: parseInt(fats) || 65,
    });
    triggerNotification();
  };

  const triggerNotification = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div id="target-config-card" className="relative bg-[#0e0c21]/40 border border-fuchsia-500/15 hover:border-fuchsia-500/30 rounded-3xl p-6 shadow-[0_0_30px_rgba(217,70,239,0.03)] space-y-6 transition-all duration-500">
      <div>
        <h2 className="text-base font-black text-white flex items-center gap-2 font-outfit uppercase tracking-wider">
          <Scale className="w-5 h-5 text-fuchsia-400" /> Aura Thresholds
        </h2>
        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Configure daily energy & macro quotas</p>
      </div>

      {showNotification && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2 font-bold uppercase tracking-wider animate-bounce">
          <Check className="w-4 h-4 stroke-[3]" /> Goals calibrated successfully!
        </div>
      )}

      {/* Preset Quick Selectors */}
      <div>
        <h3 className="text-[10px] text-fuchsia-400 font-black uppercase tracking-widest mb-3">Quick Target Blueprints</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {presets.map((preset) => {
            const isMatch =
              targets.calories === preset.calories &&
              targets.protein === preset.protein &&
              targets.carbs === preset.carbs &&
              targets.fats === preset.fats;

            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`text-left p-4 rounded-2xl border transition duration-300 relative overflow-hidden cursor-pointer ${
                  isMatch
                    ? "bg-gradient-to-tr from-fuchsia-500/10 to-pink-500/10 border-fuchsia-500/40 text-white shadow-[0_0_15px_rgba(217,70,239,0.1)]"
                    : "bg-slate-950/40 border-slate-900 hover:border-slate-800 text-slate-300"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black block tracking-wider uppercase">{preset.name}</span>
                  {isMatch && <span className="text-[8px] bg-fuchsia-500 text-slate-950 font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider">Active</span>}
                </div>
                <span className="text-[9px] text-slate-400 font-bold block mt-1">{preset.desc}</span>
                <span className="text-sm font-black text-cyan-400 mt-3 block font-outfit">{preset.calories} kcal</span>
                <span className="text-[9px] text-slate-400 font-bold block mt-1">
                  P:{preset.protein}g C:{preset.carbs}g F:{preset.fats}g
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4 pt-4 border-t border-slate-800">
        <h3 className="text-[10px] text-cyan-400 font-black uppercase tracking-widest mb-1">Custom Calibration</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-[8px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Calories (kcal)</label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full bg-[#070512] border border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-white font-black font-outfit focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500/20"
            />
          </div>
          <div>
            <label className="block text-[8px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Protein (g)</label>
            <input
              type="number"
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
              className="w-full bg-[#070512] border border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-white font-black font-outfit focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500/20"
            />
          </div>
          <div>
            <label className="block text-[8px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Carbs (g)</label>
            <input
              type="number"
              value={carbs}
              onChange={(e) => setCarbs(e.target.value)}
              className="w-full bg-[#070512] border border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-white font-black font-outfit focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500/20"
            />
          </div>
          <div>
            <label className="block text-[8px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Fats (g)</label>
            <input
              type="number"
              value={fats}
              onChange={(e) => setFats(e.target.value)}
              className="w-full bg-[#070512] border border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-white font-black font-outfit focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-fuchsia-400 text-xs font-black py-2.5 px-5 rounded-xl flex items-center gap-1.5 transition-all duration-300 ml-auto cursor-pointer uppercase tracking-wider"
        >
          <Save className="w-4 h-4" /> Save Custom Goals
        </button>
      </form>
    </div>
  );
}
