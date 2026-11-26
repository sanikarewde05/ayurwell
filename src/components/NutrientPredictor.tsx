import React, { useState } from 'react';
import { 
  HelpCircle, 
  Sparkles, 
  AlertCircle, 
  Layers, 
  CheckCircle2, 
  Leaf, 
  Lightbulb, 
  ArrowRight 
} from 'lucide-react';
import { NUTRIENT_DEFICIENCIES } from '../data/ayurvedaData';
import { NutrientDeficiency } from '../types';

export const NutrientPredictor: React.FC = () => {
  const [selectedDeficiencyId, setSelectedDeficiencyId] = useState<string>('iron');

  const activeDeficiency = NUTRIENT_DEFICIENCIES.find(d => d.id === selectedDeficiencyId) || NUTRIENT_DEFICIENCIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-semibold mb-2">
          <HelpCircle className="w-3.5 h-3.5 text-teal-700" />
          <span>Biomarker & Dhatu Pathology Correlation</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Nutrient Deficiency Predictor
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Identify root micronutrient deficiencies (Iron, Calcium, B12, Zinc, Magnesium) through physical symptoms mapped to classical Ayurvedic Seven Dhatus (Tissues) and Ojas immunity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Symptoms Selector */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block px-1">
            Common Signs & Symptoms
          </span>

          <div className="space-y-2.5">
            {NUTRIENT_DEFICIENCIES.map((item) => {
              const isSelected = item.id === activeDeficiency.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedDeficiencyId(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-white shadow-md ring-2 ring-emerald-600/20'
                      : 'border-stone-200 bg-white/70 hover:bg-white hover:border-stone-300'
                  }`}
                >
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mb-1.5 border border-emerald-200">
                    {item.suspectedNutrient.split('&')[0]}
                  </span>
                  <h4 className="text-xs font-bold text-stone-900 leading-snug">
                    {item.symptom}
                  </h4>
                  <p className="text-[11px] text-stone-500 italic mt-1 font-serif-ayur">
                    {item.ayurvedicDhatu}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Ayurvedic & Clinical Diagnosis */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-6">
          {/* Header */}
          <div className="pb-4 border-b border-stone-200">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Clinical Assessment
            </span>
            <h3 className="font-serif-ayur text-2xl sm:text-3xl font-extrabold text-stone-900 mt-2">
              {activeDeficiency.suspectedNutrient}
            </h3>
            <p className="text-xs font-semibold text-stone-500 mt-1">
              Signs: {activeDeficiency.symptom}
            </p>
          </div>

          {/* Dhatu Kshaya Banner */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4.5 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4 text-amber-700" />
              <span>Ayurvedic Pathology: {activeDeficiency.ayurvedicDhatu}</span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed font-medium">
              {activeDeficiency.dhatuExplanation}
            </p>
          </div>

          {/* Modern Clinical Impact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Modern Clinical Pathology
            </h4>
            <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3.5 rounded-xl border border-stone-200">
              {activeDeficiency.modernClinicalImpact}
            </p>
          </div>

          {/* Bioavailable Whole Foods */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-700" />
              <span>Natural Bioavailable Whole Food Sources</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeDeficiency.richFoods.map((food, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 bg-emerald-50/50 rounded-xl border border-emerald-200/60 text-xs text-emerald-950 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{food}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Classical Ayurvedic Herbal Formulations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Classical Ayurvedic Restorative Formulations</span>
            </h4>
            <div className="space-y-2">
              {activeDeficiency.herbalRemedies.map((herb, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-800 font-medium flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                  <span>{herb}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Absorption Catalyst Tip */}
          <div className="bg-teal-50/70 border border-teal-300 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-teal-900 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-teal-600" />
              <span>Ayurvedic Bioavailability & Absorption Secret</span>
            </div>
            <p className="text-xs text-teal-950 font-medium leading-relaxed">
              {activeDeficiency.absorptionBoosterTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
