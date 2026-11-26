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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2">
          <Calculator className="w-3.5 h-3.5 text-emerald-700" />
          <span>Ayurvedic Nutrition Quality Index</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Ayurvedic Nutrition Score Calculator
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Unlike modern calorie counting apps that ignore body physiology, AyurWell scores your diet across 5 classical Ahara dimensions: 6 Tastes (Shad Rasa), Pranic freshness, Agni alignment, Hydration, and Food Compatibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Input Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-stone-200">
            <h3 className="font-serif-ayur text-lg font-bold text-stone-900">
              Daily Diet Questionnaire
            </h3>
            <span className="text-xs text-stone-500">
              Adjust parameters to simulate your score
            </span>
          </div>

          {/* 1. Six Tastes Coverage */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-emerald-700" />
                <span>1. Six Tastes (Shad Rasa) Present in Today's Meals</span>
              </label>
              <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {formData.shadRasaCount} / 6 Tastes
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              value={formData.shadRasaCount}
              onChange={(e) => setFormData({ ...formData, shadRasaCount: Number(e.target.value) })}
              className="w-full accent-emerald-600"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1">
              {tastesList.map((t, i) => (
                <div key={i} className={`p-2 rounded-lg border text-[11px] ${
                  i < formData.shadRasaCount 
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold' 
                    : 'border-stone-200 bg-stone-50 text-stone-400'
                }`}>
                  <p>{t.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Prana & Freshness */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-700" />
              <span>2. Food Freshness & Pranic Vitality</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'fresh_cooked', label: 'Freshly Cooked', desc: 'Sattvic, within 3 hours' },
                { id: 'reheated_same_day', label: 'Reheated Once', desc: 'Same day cooked' },
                { id: 'frozen_packaged', label: 'Frozen / Packaged', desc: 'Canned or multi-day' }
              ].map((f) => (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setFormData({ ...formData, freshness: f.id as any })}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    formData.freshness === f.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <p className="text-xs font-bold">{f.label}</p>
                  <p className="text-[10px] text-stone-500">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Meal Regularity & Dinner Timing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Meal Schedule Regularity
              </label>
              <select
                value={formData.mealTiming}
                onChange={(e) => setFormData({ ...formData, mealTiming: e.target.value as any })}
                className="w-full bg-stone-50 px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-medium"
              >
                <option value="strictly_regular">Strictly fixed times everyday</option>
                <option value="mostly_regular">Mostly regular (± 30 mins)</option>
                <option value="irregular_late_nights">Erratic / often skip meals</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Dinner Timing
              </label>
              <select
                value={formData.dinnerTiming}
                onChange={(e) => setFormData({ ...formData, dinnerTiming: e.target.value as any })}
                className="w-full bg-stone-50 px-3 py-2.5 rounded-xl border border-stone-300 text-xs font-medium"
              >
                <option value="before_730pm">Before 7:30 PM (Sunset / early)</option>
                <option value="around_830pm">Around 8:30 PM (Moderate)</option>
                <option value="after_10pm">After 10:00 PM (Late night)</option>
              </select>
            </div>
          </div>

          {/* 4. Hydration Practice */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
              <Droplet className="w-3.5 h-3.5 text-blue-700" />
              <span>4. Hydration Quality</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'warm_water_between_meals', label: 'Warm Sips', desc: 'Between meals (Agni deepana)' },
                { id: 'room_temp_often', label: 'Room Temperature', desc: 'Normal water habits' },
                { id: 'iced_water_with_meals', label: 'Iced / Chilled', desc: 'Douses digestive flame' }
              ].map((h) => (
                <button
                  type="button"
                  key={h.id}
                  onClick={() => setFormData({ ...formData, hydrationPractice: h.id as any })}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    formData.hydrationPractice === h.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <p className="text-xs font-bold">{h.label}</p>
                  <p className="text-[10px] text-stone-500">{h.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Food Compatibility Rules */}
          <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-stone-800">Avoided Curd / Yogurt at Night?</p>
              <p className="text-[11px] text-stone-500">Charaka Samhita strictly advises against night curd</p>
            </div>
            <input
              type="checkbox"
              checked={formData.nightDairyAvoidance}
              onChange={(e) => setFormData({ ...formData, nightDairyAvoidance: e.target.checked })}
              className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full py-3.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Recalculate Ayurvedic Score</span>
          </button>
        </div>

        {/* Right: Score Gauge & Evaluation Report */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-6">
          <div className="text-center pb-6 border-b border-stone-200">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Overall Daily Evaluation
            </span>
            
            {/* Circular Gauge Display */}
            <div className="my-6 relative w-40 h-40 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={scoreResult.totalScore >= 80 ? '#059669' : scoreResult.totalScore >= 60 ? '#0d9488' : '#d97706'}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * scoreResult.totalScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif-ayur text-4xl font-extrabold text-stone-900">
                  {scoreResult.totalScore}
                </span>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                  Out of 100
                </span>
              </div>
            </div>

            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
              scoreResult.totalScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {scoreResult.grade}
            </span>
          </div>

          {/* Category Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
              Dimensional Breakdown
            </h4>

            {[
              { name: 'Six Tastes Balance (Shad Rasa)', score: scoreResult.categoryScores.tastes, max: 20 },
              { name: 'Prana & Ingredient Freshness', score: scoreResult.categoryScores.pranaFreshness, max: 20 },
              { name: 'Agni Digestibility & Timing', score: scoreResult.categoryScores.agniTiming, max: 25 },
              { name: 'Mindful Hydration Routine', score: scoreResult.categoryScores.hydrationMind, max: 20 },
              { name: 'Viruddha Ahara Avoidance', score: scoreResult.categoryScores.compatibility, max: 15 },
            ].map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-stone-700">
                  <span>{cat.name}</span>
                  <span className="font-mono">{cat.score} / {cat.max}</span>
                </div>
                <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: `${(cat.score / cat.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Key Strengths */}
          {scoreResult.keyStrengths.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Observed Sattvic Strengths</span>
              </span>
              <ul className="space-y-1">
                {scoreResult.keyStrengths.map((str, i) => (
                  <li key={i} className="text-xs text-stone-700 flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Corrective Actions */}
          {scoreResult.correctiveActions.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Ayurvedic Action Recommendations</span>
              </span>
              <ul className="space-y-1">
                {scoreResult.correctiveActions.map((act, i) => (
                  <li key={i} className="text-xs text-stone-700 flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">•</span>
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
