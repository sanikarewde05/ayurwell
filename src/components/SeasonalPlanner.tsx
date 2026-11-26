import React, { useState } from 'react';
import { 
  Calendar, 
  Sun, 
  CloudRain, 
  Snowflake, 
  Wind, 
  Leaf, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  Clock 
} from 'lucide-react';
import { SEASONS_DATA } from '../data/ayurvedaData';
import { SeasonInfo } from '../types';

export const SeasonalPlanner: React.FC = () => {
  // Current month detection: Late winter / Spring / etc.
  const now = new Date();
  const month = now.getMonth(); // 0 to 11
  
  let initialSeasonId = 'hemanta';
  if (month === 0 || month === 1) initialSeasonId = 'shishira'; // Jan, Feb
  else if (month === 2 || month === 3) initialSeasonId = 'vasanta'; // Mar, Apr
  else if (month === 4 || month === 5) initialSeasonId = 'grishma'; // May, Jun
  else if (month === 6 || month === 7) initialSeasonId = 'varsha';  // Jul, Aug
  else if (month === 8 || month === 9) initialSeasonId = 'sharad';  // Sep, Oct
  else initialSeasonId = 'hemanta'; // Nov, Dec

  const [selectedSeasonId, setSelectedSeasonId] = useState<string>(initialSeasonId);

  const activeSeason = SEASONS_DATA.find(s => s.id === selectedSeasonId) || SEASONS_DATA[0];

  const getSeasonIcon = (id: string) => {
    switch (id) {
      case 'shishira': return <Snowflake className="w-5 h-5 text-sky-600" />;
      case 'vasanta': return <Leaf className="w-5 h-5 text-emerald-600" />;
      case 'grishma': return <Sun className="w-5 h-5 text-amber-500" />;
      case 'varsha': return <CloudRain className="w-5 h-5 text-blue-600" />;
      case 'sharad': return <Wind className="w-5 h-5 text-orange-500" />;
      default: return <Snowflake className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
          <Calendar className="w-3.5 h-3.5 text-amber-700" />
          <span>Ritucharya (The Six Ayurvedic Seasons)</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Seasonal Diet & Lifestyle Planner
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          As the seasons revolve, the environmental sun, wind, and rain dictate the ebb and flow of Vata, Pitta, and Kapha within your body. Aligning your diet to Ritucharya prevents seasonal diseases and fortifies natural immunity (Bala).
        </p>
      </div>

      {/* Six Seasons Horizontal Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {SEASONS_DATA.map((season) => {
          const isSelected = season.id === activeSeason.id;
          const isCurrent = season.id === initialSeasonId;

          return (
            <button
              key={season.id}
              onClick={() => setSelectedSeasonId(season.id)}
              className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer relative overflow-hidden flex flex-col items-center justify-center gap-1.5 ${
                isSelected
                  ? 'border-emerald-600 bg-white shadow-md ring-2 ring-emerald-600/20'
                  : 'border-stone-200 bg-white/70 hover:bg-white hover:border-stone-300'
              }`}
            >
              {isCurrent && (
                <span className="absolute top-1 right-1 text-[9px] font-bold bg-amber-400 text-stone-950 px-1.5 py-0.2 rounded-full uppercase tracking-tighter">
                  Active
                </span>
              )}
              <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center shadow-2xs">
                {getSeasonIcon(season.id)}
              </div>
              <p className="text-xs font-bold text-stone-900 leading-tight">
                {season.sanskritName}
              </p>
              <p className="text-[10px] text-stone-500">
                {season.englishName}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Season Detailed Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider">
                {activeSeason.indianCalendarMonths}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                {activeSeason.months}
              </span>
            </div>
            <h3 className="font-serif-ayur text-3xl font-extrabold text-stone-900">
              {activeSeason.sanskritName} — {activeSeason.englishName}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              {activeSeason.description}
            </p>
          </div>

          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-center shrink-0">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
              Natural Immunity (Bala)
            </span>
            <span className={`text-base font-extrabold ${
              activeSeason.immunityLevel === 'High' ? 'text-emerald-700' : activeSeason.immunityLevel === 'Medium' ? 'text-amber-600' : 'text-rose-600'
            }`}>
              {activeSeason.immunityLevel} Immunity
            </span>
            <span className="text-[10px] text-stone-400 block mt-0.5">
              Tastes: {activeSeason.dominantTastes}
            </span>
          </div>
        </div>

        {/* Dosha Dynamics (Sanchaya, Prakopa, Prashama) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200">
            <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">
              Accumulation (Sanchaya)
            </span>
            <p className="text-xs text-amber-950 font-medium mt-1">
              {activeSeason.doshaState.sanchaya}
            </p>
          </div>
          <div className="p-3.5 bg-rose-50/60 rounded-xl border border-rose-200">
            <span className="text-[11px] font-bold text-rose-900 uppercase tracking-wider block">
              Aggravation (Prakopa)
            </span>
            <p className="text-xs text-rose-950 font-bold mt-1">
              {activeSeason.doshaState.prakopa}
            </p>
          </div>
          <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200">
            <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider block">
              Pacification (Prashama)
            </span>
            <p className="text-xs text-emerald-950 font-medium mt-1">
              {activeSeason.doshaState.prashama}
            </p>
          </div>
        </div>

        {/* Dietary Regimen: Favor vs Avoid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* Foods to favor */}
          <div className="border border-emerald-200 rounded-2xl p-4.5 bg-emerald-50/30 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Recommended Seasonal Foods (Pathya)</span>
            </div>
            <ul className="space-y-1.5">
              {activeSeason.recommendedFoods.map((f, i) => (
                <li key={i} className="text-xs text-stone-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Foods to avoid */}
          <div className="border border-rose-200 rounded-2xl p-4.5 bg-rose-50/30 space-y-2.5">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
              <XCircle className="w-4 h-4 text-rose-700" />
              <span>Seasonal Foods to Strictly Avoid (Apathya)</span>
            </div>
            <ul className="space-y-1.5">
              {activeSeason.foodsToAvoid.map((f, i) => (
                <li key={i} className="text-xs text-stone-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lifestyle & Vihara Routine */}
        <div className="pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-700" />
            <span>Seasonal Lifestyle & Vihara Guidelines</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeSeason.lifestyleGuidelines.map((guide, idx) => (
              <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 font-medium flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                <span>{guide}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
