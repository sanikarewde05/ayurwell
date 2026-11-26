import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Layers, 
  ShieldCheck, 
  ArrowRight,
  BookOpen,
  Printer,
  ChevronRight
} from 'lucide-react';
import { DISEASE_PLANS } from '../data/ayurvedaData';
import { DiseasePlan } from '../types';

export const DiseasePlanner: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pcos');
  const [filterCategory, setFilterCategory] = useState<'All' | 'Women\'s Health' | 'Metabolic & Digestive' | 'Cardiovascular & Vitality'>('Women\'s Health');

  const filteredPlans = DISEASE_PLANS.filter(plan => {
    if (filterCategory === 'All') return true;
    return plan.category === filterCategory;
  });

  const activePlan = DISEASE_PLANS.find(p => p.id === selectedPlanId) || DISEASE_PLANS[0];

  const handlePrintPlan = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-semibold mb-2">
          <Heart className="w-3.5 h-3.5 text-rose-600" />
          <span>Disease-Based & Specialized Women's Nutrition</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Personalized Ayurvedic Clinical Diet Plans
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Root-cause nutritional therapy targeting Dhatu balance, metabolic harmony, and hormonal rhythms as outlined in ancient classical treatises.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { id: 'Women\'s Health', label: "🌸 Women's Health (PCOS, Pregnancy, Anemia, etc.)" },
          { id: 'Metabolic & Digestive', label: "🌿 Metabolic & Digestive (Diabetes, IBS, Agni)" },
          { id: 'Cardiovascular & Vitality', label: "❤️ Cardiovascular & Vitality" },
          { id: 'All', label: "All Conditions" }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === cat.id
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Layout: Left Selector Sidebar + Right Deep Plan View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List of Plans */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block px-1">
            Available Clinical Protocols ({filteredPlans.length})
          </span>
          <div className="space-y-2.5">
            {filteredPlans.map((plan) => {
              const isSelected = plan.id === activePlan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'border-emerald-600 bg-white shadow-md ring-2 ring-emerald-600/20'
                      : 'border-stone-200 bg-white/70 hover:bg-white hover:border-stone-300'
                  }`}
                >
                  {plan.isWomensHealth && (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full inline-block mb-1.5">
                      Women’s Health
                    </span>
                  )}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                        {plan.name}
                      </h4>
                      <p className="text-xs text-stone-500 italic mt-0.5">
                        {plan.ayurvedicTerm}
                      </p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-stone-400 group-hover:translate-x-0.5 transition-transform ${isSelected ? 'text-emerald-600' : ''}`} />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-stone-600">
                    <span className="font-semibold text-emerald-800">Imbalance:</span>
                    <span className="truncate">{plan.doshaImbalance}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Plan Deep Blueprint */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-8">
          {/* Plan Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {activePlan.category}
                </span>
                <span className="text-xs text-stone-500 font-serif-ayur italic">
                  {activePlan.ayurvedicTerm}
                </span>
              </div>
              <h3 className="font-serif-ayur text-2xl sm:text-3xl font-extrabold text-stone-900">
                {activePlan.name}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                {activePlan.description}
              </p>
            </div>

            <button
              onClick={handlePrintPlan}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer shrink-0"
              title="Print Clinical Plan"
            >
              <Printer className="w-3.5 h-3.5 text-stone-700" />
              <span>Print Plan</span>
            </button>
          </div>

          {/* Dosha & Dhatu Pathology Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200/80">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
                Primary Dosha Pathology
              </span>
              <p className="text-xs font-medium text-emerald-950 mt-1">
                {activePlan.doshaImbalance}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
                Dhatus & Channels Affected
              </span>
              <p className="text-xs font-medium text-emerald-950 mt-1">
                {activePlan.dhatuAffected}
              </p>
            </div>
          </div>

          {/* Special Therapy Box (e.g. Seed Cycling for PCOS or Garbhini Paricharya) */}
          {activePlan.specialTherapy && (
            <div className="bg-amber-50/80 border border-amber-300 rounded-2xl p-4.5 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Special Classical Therapeutic Protocol</span>
              </div>
              <p className="text-xs text-amber-900 font-medium leading-relaxed">
                {activePlan.specialTherapy}
              </p>
            </div>
          )}

          {/* Therapeutic Goals */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Clinical Goals & Action Strategy</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activePlan.keyGoals.map((goal, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-200/60 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dietary Rules: Favor vs Avoid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Foods to Favor */}
            <div className="border border-emerald-200 rounded-2xl p-4 bg-emerald-50/30 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Ahara to Favor (Pathya)</span>
              </div>
              <ul className="space-y-1.5">
                {activePlan.dietaryGuidelines.favor.map((item, idx) => (
                  <li key={idx} className="text-xs text-stone-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Foods to Avoid */}
            <div className="border border-rose-200 rounded-2xl p-4 bg-rose-50/30 space-y-2.5">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
                <XCircle className="w-4 h-4 text-rose-700" />
                <span>Ahara to Strictly Avoid (Apathya)</span>
              </div>
              <ul className="space-y-1.5">
                {activePlan.dietaryGuidelines.avoid.map((item, idx) => (
                  <li key={idx} className="text-xs text-stone-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Complete 7-Slot Daily Meal Timetable */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-700" />
              <span>Personalized Daily Meal Timetable</span>
            </h4>
            <div className="space-y-2.5 border border-stone-200 rounded-2xl p-4 bg-stone-50/60 divide-y divide-stone-200/60">
              {[
                { label: 'Early Morning (06:00 AM)', value: activePlan.mealPlan.earlyMorning, bg: 'text-amber-700' },
                { label: 'Energizing Breakfast (08:00 AM)', value: activePlan.mealPlan.breakfast, bg: 'text-emerald-800' },
                { label: 'Mid-Morning Elixir (10:30 AM)', value: activePlan.mealPlan.midMorning, bg: 'text-teal-700' },
                { label: 'Chief Meal / Lunch (12:30 PM)', value: activePlan.mealPlan.lunch, bg: 'text-emerald-900' },
                { label: 'Evening Rejuvenation (04:30 PM)', value: activePlan.mealPlan.eveningSnack, bg: 'text-amber-800' },
                { label: 'Light Restorative Dinner (07:30 PM)', value: activePlan.mealPlan.dinner, bg: 'text-purple-800' },
                { label: 'Bedtime Tonic (09:45 PM)', value: activePlan.mealPlan.bedtime, bg: 'text-indigo-800' },
              ].map((slot, idx) => (
                <div key={idx} className={`pt-2.5 first:pt-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4`}>
                  <span className={`text-xs font-bold uppercase tracking-wider shrink-0 sm:w-44 ${slot.bg}`}>
                    {slot.label}
                  </span>
                  <p className="text-xs text-stone-800 leading-relaxed font-medium">
                    {slot.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Classical Ayurvedic Herbs & Formulations */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-700" />
              <span>Recommended Rasayanas & Botanical Formulations</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activePlan.recommendedHerbs.map((herb, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="text-xs font-bold text-stone-900 block">{herb.name}</span>
                  <p className="text-[11px] text-stone-600 mt-0.5">{herb.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
