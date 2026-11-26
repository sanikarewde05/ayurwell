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
  ChevronRight,
  Flame,
  Award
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#103522] border border-[#C5A059]/40 text-[#F3E5AB] text-xs font-bold shadow-md">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-serif-classical">॥ रोगानुसार आहार योजना ॥</span>
          <span className="text-white/40">•</span>
          <span>Disease-Based & Specialized Women's Nutrition</span>
        </div>
        <h2 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#0D2619]">
          Clinical Ayurvedic Diet Protocols
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4F44] font-marcellus leading-relaxed">
          Root-cause nutritional therapy targeting Dhatu balance, metabolic harmony, and hormonal rhythms as outlined in ancient classical treatises.
        </p>
      </div>

      {/* Category Filter Pills in Royal Style */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {[
          { id: 'Women\'s Health', label: "🌸 Women's Health (PCOS, Pregnancy, Anemia, Menopause)" },
          { id: 'Metabolic & Digestive', label: "🌿 Metabolic & Digestive (Diabetes, IBS, Agni Reset)" },
          { id: 'Cardiovascular & Vitality', label: "❤️ Cardiovascular & Vitality" },
          { id: 'All', label: "All Protocols" }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id as any)}
            className={`px-4.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer font-marcellus ${
              filterCategory === cat.id
                ? 'btn-forest shadow-md border-[#C5A059]'
                : 'bg-white hover:bg-[#FAF0D7]/50 text-[#3C3228] border border-[#C5A059]/30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Grid: Left Selector Sidebar + Right Blueprint */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List of Plans */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-[#8A641B] block px-1 font-serif-classical">
            Select Protocol ({filteredPlans.length})
          </span>
          <div className="space-y-3">
            {filteredPlans.map((plan) => {
              const isSelected = plan.id === activePlan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'border-[#B8892E] bg-white shadow-xl ring-2 ring-[#C5A059]/40'
                      : 'border-[#C5A059]/30 bg-white/80 hover:bg-white hover:border-[#B8892E]'
                  }`}
                >
                  {plan.isWomensHealth && (
                    <span className="text-[10px] font-black text-rose-900 bg-rose-100 border border-rose-300 px-2.5 py-0.5 rounded-full inline-block mb-1.5 uppercase tracking-wider">
                      Women’s Health
                    </span>
                  )}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-serif-royal text-sm font-bold text-[#0D2619] group-hover:text-[#B8892E] transition-colors">
                        {plan.name}
                      </h4>
                      <p className="text-xs text-[#8A641B] italic mt-0.5 font-marcellus">
                        {plan.ayurvedicTerm}
                      </p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform ${isSelected ? 'text-[#B8892E]' : ''}`} />
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#5C4F44]">
                    <span className="font-bold text-[#103522]">Imbalance:</span>
                    <span className="truncate font-marcellus">{plan.doshaImbalance}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Plan Deep Blueprint */}
        <div className="lg:col-span-8 ayur-card p-6 sm:p-10 border-[#C5A059]/60 shadow-2xl bg-white space-y-8">
          {/* Plan Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#C5A059]/30">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-[#103522] text-[#F3E5AB] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-[#C5A059]/40">
                  {activePlan.category}
                </span>
                <span className="text-xs text-[#8A641B] font-serif-classical italic">
                  {activePlan.ayurvedicTerm}
                </span>
              </div>
              <h3 className="font-serif-royal text-2xl sm:text-3xl font-extrabold text-[#0D2619]">
                {activePlan.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4F44] mt-2 leading-relaxed font-marcellus">
                {activePlan.description}
              </p>
            </div>

            <button
              onClick={handlePrintPlan}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#103522] bg-[#FAF0D7] hover:bg-[#F3E5AB] border border-[#C5A059]/40 transition-colors cursor-pointer shrink-0"
              title="Print Clinical Plan"
            >
              <Printer className="w-3.5 h-3.5 text-[#8A641B]" />
              <span>Print Plan</span>
            </button>
          </div>

          {/* Dosha & Dhatu Pathology Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF5E8] p-5 rounded-2xl border border-[#C5A059]/40">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#8A641B] block font-serif-classical">
                Primary Dosha Pathology
              </span>
              <p className="text-xs font-bold text-[#0D2619] mt-1 font-marcellus">
                {activePlan.doshaImbalance}
              </p>
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#8A641B] block font-serif-classical">
                Dhatus & Channels Affected
              </span>
              <p className="text-xs font-bold text-[#0D2619] mt-1 font-marcellus">
                {activePlan.dhatuAffected}
              </p>
            </div>
          </div>

          {/* Special Classical Therapeutic Protocol */}
          {activePlan.specialTherapy && (
            <div className="bg-linear-to-r from-[#FAF0D7] to-[#F5E5C9] border border-[#C5A059] rounded-2xl p-5 space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 text-[#6E4B14] font-black text-xs uppercase tracking-wider font-serif-classical">
                <Sparkles className="w-4 h-4 text-[#B8892E]" />
                <span>Special Classical Therapeutic Protocol</span>
              </div>
              <p className="text-xs text-[#4A320A] font-bold leading-relaxed font-marcellus">
                {activePlan.specialTherapy}
              </p>
            </div>
          )}

          {/* Therapeutic Goals */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0D2619] mb-3 flex items-center gap-2 font-serif-classical">
              <ShieldCheck className="w-4 h-4 text-[#103522]" />
              <span>Clinical Goals & Action Strategy</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activePlan.keyGoals.map((goal, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-[#FDFBF7] p-3.5 rounded-xl border border-[#C5A059]/30 text-xs text-[#3E342B] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#103522] shrink-0 mt-0.5" />
                  <span className="leading-snug">{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dietary Rules: Favor vs Avoid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Foods to Favor */}
            <div className="border border-emerald-300 rounded-2xl p-5 bg-[#F2F8F4] space-y-3">
              <div className="flex items-center gap-2 text-emerald-950 font-black text-xs uppercase tracking-wider font-serif-classical">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Ahara to Favor (Pathya)</span>
              </div>
              <ul className="space-y-2">
                {activePlan.dietaryGuidelines.favor.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#263E2E] flex items-start gap-2 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Foods to Avoid */}
            <div className="border border-rose-300 rounded-2xl p-5 bg-[#FDF2F0] space-y-3">
              <div className="flex items-center gap-2 text-rose-950 font-black text-xs uppercase tracking-wider font-serif-classical">
                <XCircle className="w-4 h-4 text-rose-700" />
                <span>Ahara to Strictly Avoid (Apathya)</span>
              </div>
              <ul className="space-y-2">
                {activePlan.dietaryGuidelines.avoid.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#4F221B] flex items-start gap-2 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Complete 7-Slot Daily Meal Timetable */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0D2619] mb-3 flex items-center gap-2 font-serif-classical">
              <Clock className="w-4 h-4 text-[#B8892E]" />
              <span>Personalized Daily Meal Timetable</span>
            </h4>
            <div className="space-y-3 border border-[#C5A059]/40 rounded-2xl p-5 bg-[#FAF8F5] divide-y divide-[#C5A059]/20">
              {[
                { label: 'Early Morning (06:00 AM)', value: activePlan.mealPlan.earlyMorning, color: 'text-amber-800' },
                { label: 'Energizing Breakfast (08:00 AM)', value: activePlan.mealPlan.breakfast, color: 'text-emerald-900' },
                { label: 'Mid-Morning Elixir (10:30 AM)', value: activePlan.mealPlan.midMorning, color: 'text-teal-800' },
                { label: 'Chief Meal / Lunch (12:30 PM)', value: activePlan.mealPlan.lunch, color: 'text-[#103522]' },
                { label: 'Evening Rejuvenation (04:30 PM)', value: activePlan.mealPlan.eveningSnack, color: 'text-amber-900' },
                { label: 'Light Restorative Dinner (07:30 PM)', value: activePlan.mealPlan.dinner, color: 'text-purple-900' },
                { label: 'Bedtime Tonic (09:45 PM)', value: activePlan.mealPlan.bedtime, color: 'text-indigo-900' },
              ].map((slot, idx) => (
                <div key={idx} className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                  <span className={`text-xs font-black uppercase tracking-wider shrink-0 sm:w-48 ${slot.color} font-serif-classical`}>
                    {slot.label}
                  </span>
                  <p className="text-xs text-[#2A231C] leading-relaxed font-semibold font-marcellus">
                    {slot.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Classical Ayurvedic Herbs & Formulations */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#0D2619] mb-3 flex items-center gap-2 font-serif-classical">
              <BookOpen className="w-4 h-4 text-[#103522]" />
              <span>Recommended Rasayanas & Botanical Formulations</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activePlan.recommendedHerbs.map((herb, idx) => (
                <div key={idx} className="p-4 bg-[#FAF5E8] rounded-xl border border-[#C5A059]/40">
                  <span className="text-xs font-bold text-[#0D2619] block font-serif-royal">{herb.name}</span>
                  <p className="text-[11px] text-[#5C4F44] mt-1 font-marcellus">{herb.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
