import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  Utensils,
  Clock,
  Droplet,
  Flame
} from 'lucide-react';
import { calculateNutritionScore, ScoreAssessmentInput } from '../utils/scoring';

export const NutritionScoreCalc: React.FC = () => {
  const [formData, setFormData] = useState<ScoreAssessmentInput>({
    shadRasaCount: 5,
    freshness: 'fresh_cooked',
    mealTiming: 'strictly_regular',
    eatingMindfulness: 'peaceful_no_screens',
    hydrationPractice: 'warm_water_between_meals',
    dinnerTiming: 'before_730pm',
    nightDairyAvoidance: true,
    oilQuality: 'desi_cow_ghee_mustard_coconut'
  });

  const [scoreResult, setScoreResult] = useState(() => calculateNutritionScore(formData));

  const handleCalculate = () => {
    const result = calculateNutritionScore(formData);
    setScoreResult(result);
  };

  const tastesList = [
    { name: "Sweet (Madhura)", eg: "Rice, Ghee, Wheat, Milk" },
    { name: "Sour (Amla)", eg: "Lemon, Amla, Pomegranate" },
    { name: "Salty (Lavana)", eg: "Rock salt (Saindhava)" },
    { name: "Pungent (Katu)", eg: "Ginger, Black pepper, Cumin" },
    { name: "Bitter (Tikta)", eg: "Methi leaves, Turmeric, Neem" },
    { name: "Astringent (Kashaya)", eg: "Lentils, Green tea, Apples" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#103522] border border-[#C5A059]/40 text-[#F3E5AB] text-xs font-bold shadow-md">
          <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-serif-classical">॥ षड्रस पोषण मानदण्डः ॥</span>
          <span className="text-white/40">•</span>
          <span>Ayurvedic Nutrition Quality Index</span>
        </div>
        <h2 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#0D2619]">
          Ayurvedic Nutrition Score Calculator
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4F44] font-marcellus leading-relaxed">
          Unlike modern calorie counting apps that ignore body physiology, AyurWell scores your diet across 5 classical Ahara dimensions: 6 Tastes (Shad Rasa), Pranic freshness, Agni alignment, Hydration, and Food Compatibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Input Form */}
        <div className="lg:col-span-7 ayur-card p-6 sm:p-10 border-[#C5A059]/60 shadow-2xl bg-white space-y-7">
          <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/30">
            <h3 className="font-serif-royal text-xl font-bold text-[#0D2619]">
              Daily Ahara Quality Parameters
            </h3>
            <span className="text-xs font-serif-classical text-[#8A641B]">
              Simulate your daily score
            </span>
          </div>

          {/* 1. Six Tastes Coverage */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-[#0D2619] flex items-center gap-2 font-serif-classical">
                <Utensils className="w-4 h-4 text-[#B8892E]" />
                <span>1. Six Tastes (Shad Rasa) Present in Today's Meals</span>
              </label>
              <span className="text-xs font-black text-[#8A641B] bg-[#FAF0D7] border border-[#C5A059]/50 px-3 py-1 rounded-full">
                {formData.shadRasaCount} / 6 Tastes
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              value={formData.shadRasaCount}
              onChange={(e) => setFormData({ ...formData, shadRasaCount: Number(e.target.value) })}
              className="w-full accent-[#B8892E]"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {tastesList.map((t, i) => (
                <div key={i} className={`p-2.5 rounded-xl border text-xs font-medium ${
                  i < formData.shadRasaCount 
                    ? 'border-[#B8892E] bg-[#FAF5E8] text-[#0D2619] font-bold shadow-2xs' 
                    : 'border-[#C5A059]/20 bg-[#FAF8F5] text-stone-400'
                }`}>
                  <p className="font-serif-royal text-[11px]">{t.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Prana & Freshness */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-wider text-[#0D2619] flex items-center gap-2 font-serif-classical">
              <Flame className="w-4 h-4 text-amber-700" />
              <span>2. Food Freshness & Pranic Vitality</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'fresh_cooked', label: 'Freshly Cooked', desc: 'Sattvic, within 3 hours' },
                { id: 'reheated_same_day', label: 'Reheated Once', desc: 'Cooked same day' },
                { id: 'frozen_packaged', label: 'Packaged / Canned', desc: 'Tamasic / Multi-day' }
              ].map((f) => (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setFormData({ ...formData, freshness: f.id as any })}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    formData.freshness === f.id
                      ? 'border-[#B8892E] bg-[#FAF5E8] text-[#0D2619] font-bold shadow-md ring-2 ring-[#C5A059]/40'
                      : 'border-[#C5A059]/30 hover:border-[#B8892E] text-stone-700 bg-[#FDFBF7]'
                  }`}
                >
                  <p className="text-xs font-bold font-serif-royal">{f.label}</p>
                  <p className="text-[10px] text-stone-500 font-marcellus mt-0.5">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Meal Regularity & Dinner Timing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#0D2619] mb-1.5 font-serif-classical">
                Meal Schedule Regularity
              </label>
              <select
                value={formData.mealTiming}
                onChange={(e) => setFormData({ ...formData, mealTiming: e.target.value as any })}
                className="w-full bg-[#FAF5E8] px-3.5 py-3 rounded-2xl border border-[#C5A059] text-xs font-bold text-[#1B150F] shadow-xs"
              >
                <option value="strictly_regular">Strictly fixed times everyday</option>
                <option value="mostly_regular">Mostly regular (± 30 mins)</option>
                <option value="irregular_late_nights">Erratic / often skip meals</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#0D2619] mb-1.5 font-serif-classical">
                Dinner Timing (Agni Winddown)
              </label>
              <select
                value={formData.dinnerTiming}
                onChange={(e) => setFormData({ ...formData, dinnerTiming: e.target.value as any })}
                className="w-full bg-[#FAF5E8] px-3.5 py-3 rounded-2xl border border-[#C5A059] text-xs font-bold text-[#1B150F] shadow-xs"
              >
                <option value="before_730pm">Before 7:30 PM (Sunset / early)</option>
                <option value="around_830pm">Around 8:30 PM (Moderate)</option>
                <option value="after_10pm">After 10:00 PM (Late night)</option>
              </select>
            </div>
          </div>

          {/* 4. Hydration Practice */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-wider text-[#0D2619] flex items-center gap-2 font-serif-classical">
              <Droplet className="w-4 h-4 text-blue-700" />
              <span>4. Hydration Quality (Ushanodaka)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'warm_water_between_meals', label: 'Warm Sips', desc: 'Between meals (Kindles Agni)' },
                { id: 'room_temp_often', label: 'Room Temperature', desc: 'General hydration' },
                { id: 'iced_water_with_meals', label: 'Iced / Chilled', desc: 'Douses digestive flame' }
              ].map((h) => (
                <button
                  type="button"
                  key={h.id}
                  onClick={() => setFormData({ ...formData, hydrationPractice: h.id as any })}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    formData.hydrationPractice === h.id
                      ? 'border-[#B8892E] bg-[#FAF5E8] text-[#0D2619] font-bold shadow-md ring-2 ring-[#C5A059]/40'
                      : 'border-[#C5A059]/30 hover:border-[#B8892E] text-stone-700 bg-[#FDFBF7]'
                  }`}
                >
                  <p className="text-xs font-bold font-serif-royal">{h.label}</p>
                  <p className="text-[10px] text-stone-500 font-marcellus mt-0.5">{h.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Night Curd Rule */}
          <div className="p-4 bg-[#FAF5E8] rounded-2xl border border-[#C5A059]/40 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#0D2619] font-serif-royal">Avoided Curd / Yogurt at Night?</p>
              <p className="text-[11px] text-[#5C4F44] font-marcellus">Charaka strictly advises against night curd to prevent channel blockage</p>
            </div>
            <input
              type="checkbox"
              checked={formData.nightDairyAvoidance}
              onChange={(e) => setFormData({ ...formData, nightDairyAvoidance: e.target.checked })}
              className="w-5 h-5 accent-[#B8892E] rounded cursor-pointer"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="btn-gold w-full py-4 rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Recalculate Ayurvedic Score</span>
          </button>
        </div>

        {/* Right Gauge & Report */}
        <div className="lg:col-span-5 ayur-card p-6 sm:p-10 border-[#C5A059]/60 shadow-2xl bg-white space-y-6">
          <div className="text-center pb-6 border-b border-[#C5A059]/30">
            <span className="text-xs font-black uppercase tracking-widest text-[#8A641B] font-serif-classical">
              Overall Daily Evaluation
            </span>
            
            {/* Circular Gauge Display */}
            <div className="my-6 relative w-44 h-44 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#FAF0D7"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={scoreResult.totalScore >= 80 ? '#B8892E' : scoreResult.totalScore >= 60 ? '#103522' : '#8B3A22'}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * scoreResult.totalScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif-royal text-4xl sm:text-5xl font-extrabold text-[#0D2619]">
                  {scoreResult.totalScore}
                </span>
                <span className="text-[10px] font-black text-[#8A641B] uppercase tracking-widest mt-1">
                  Out of 100
                </span>
              </div>
            </div>

            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold border ${
              scoreResult.totalScore >= 80 ? 'bg-[#FAF0D7] text-[#0D2619] border-[#C5A059]' : 'bg-amber-100 text-amber-950 border-amber-300'
            }`}>
              {scoreResult.grade}
            </span>
          </div>

          {/* Breakdown bars */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0D2619] font-serif-classical">
              Dimensional Ahara Breakdown
            </h4>

            {[
              { name: 'Six Tastes Balance (Shad Rasa)', score: scoreResult.categoryScores.tastes, max: 20 },
              { name: 'Prana & Ingredient Freshness', score: scoreResult.categoryScores.pranaFreshness, max: 20 },
              { name: 'Agni Digestibility & Timing', score: scoreResult.categoryScores.agniTiming, max: 25 },
              { name: 'Mindful Hydration Routine', score: scoreResult.categoryScores.hydrationMind, max: 20 },
              { name: 'Viruddha Ahara Avoidance', score: scoreResult.categoryScores.compatibility, max: 15 },
            ].map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#3C3228] font-marcellus">
                  <span>{cat.name}</span>
                  <span className="font-mono text-[#8A641B]">{cat.score} / {cat.max}</span>
                </div>
                <div className="w-full h-2 bg-[#FAF0D7] rounded-full overflow-hidden border border-[#C5A059]/30">
                  <div 
                    className="h-full bg-linear-to-r from-[#B8892E] to-[#9E7220] rounded-full"
                    style={{ width: `${(cat.score / cat.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Key Strengths */}
          {scoreResult.keyStrengths.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#103522] flex items-center gap-1.5 font-serif-classical">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#103522]" />
                <span>Observed Sattvic Strengths</span>
              </span>
              <ul className="space-y-1">
                {scoreResult.keyStrengths.map((str, i) => (
                  <li key={i} className="text-xs text-[#3C3228] flex items-start gap-2 font-marcellus">
                    <span className="text-[#B8892E] font-bold">✦</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Corrective Actions */}
          {scoreResult.correctiveActions.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#8B3A22] flex items-center gap-1.5 font-serif-classical">
                <AlertCircle className="w-3.5 h-3.5 text-[#8B3A22]" />
                <span>Ayurvedic Action Recommendations</span>
              </span>
              <ul className="space-y-1">
                {scoreResult.correctiveActions.map((act, i) => (
                  <li key={i} className="text-xs text-[#4F221B] flex items-start gap-2 font-marcellus">
                    <span className="text-[#8B3A22] font-bold">✦</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
