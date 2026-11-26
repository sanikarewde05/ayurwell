import React, { useState } from 'react';
import { Wallet, CheckCircle2, TrendingDown, ShoppingBag, Sparkles, AlertCircle } from 'lucide-react';
import { BUDGET_PLANS } from '../data/ayurvedaData';
import { BudgetTierPlan } from '../types';

export const BudgetPlanner: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<'low' | 'moderate' | 'premium'>('low');

  const activeTier = BUDGET_PLANS.find(b => b.tierId === selectedTierId) || BUDGET_PLANS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2">
          <Wallet className="w-3.5 h-3.5 text-emerald-700" />
          <span>Affordable Holistic Nutrition for Everyone</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Budget-Based Ayurvedic Diet Planner
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Ancient Ayurveda proves that true healing does not require costly exotic foods. Humble Indian superfoods—Moong Dal, Ragi, Lauki, Jaggery, Cumin, and Amla—provide 100% vital nutrition starting at just ₹80 per day.
        </p>
      </div>

      {/* Tier Switcher Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {BUDGET_PLANS.map((plan) => {
          const isSelected = plan.tierId === activeTier.tierId;
          return (
            <button
              key={plan.tierId}
              onClick={() => setSelectedTierId(plan.tierId)}
              className={`p-5 rounded-3xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'border-emerald-600 bg-white shadow-lg ring-2 ring-emerald-600/20'
                  : 'border-stone-200 bg-white/70 hover:bg-white hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {plan.tierId === 'low' ? 'Pocket Friendly' : plan.tierId === 'moderate' ? 'Standard Family' : 'Rasayana Care'}
                </span>
                <span className="font-serif-ayur font-extrabold text-sm text-stone-900">
                  {plan.budgetRange.split('(')[0]}
                </span>
              </div>
              <h3 className="font-serif-ayur text-lg font-bold text-stone-900">
                {plan.title}
              </h3>
              <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                {plan.targetAudience}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Tier Blueprint */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-6">
        {/* Header & Philosophy */}
        <div className="pb-6 border-b border-stone-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                Daily Budget: {activeTier.budgetRange}
              </span>
              <h3 className="font-serif-ayur text-3xl font-extrabold text-stone-900 mt-2">
                {activeTier.title}
              </h3>
            </div>
            <div className="bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-200 text-right">
              <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                Estimated Grocery Budget
              </span>
              <span className="text-xs font-semibold text-stone-800">
                {activeTier.weeklyGroceryEstimate}
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed bg-stone-50 p-4 rounded-2xl border border-stone-200/80">
            <strong>Nutritional Philosophy:</strong> {activeTier.philosophy}
          </p>
        </div>

        {/* Key Affordable Superfoods */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>Pantry Superfoods Utilized</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {activeTier.keyAffordableSuperfoods.map((food, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-emerald-50/50 rounded-xl border border-emerald-200/60 text-xs text-emerald-950 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{food}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Meal Daily Menu Plan */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2.5 flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-teal-700" />
            <span>Complete Daily Sample Meal Plan</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Energizing Breakfast
              </span>
              <p className="text-xs text-stone-800 font-medium leading-relaxed">
                {activeTier.dailyMeals.breakfast}
              </p>
            </div>
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                Wholesome Lunch (Chief Meal)
              </span>
              <p className="text-xs text-stone-800 font-medium leading-relaxed">
                {activeTier.dailyMeals.lunch}
              </p>
            </div>
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Afternoon Tea & Snack
              </span>
              <p className="text-xs text-stone-800 font-medium leading-relaxed">
                {activeTier.dailyMeals.snack}
              </p>
            </div>
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-800">
                Light Restorative Dinner
              </span>
              <p className="text-xs text-stone-800 font-medium leading-relaxed">
                {activeTier.dailyMeals.dinner}
              </p>
            </div>
          </div>
        </div>

        {/* Smart Ayurvedic Cost-Cutting Hacks */}
        <div className="pt-2 border-t border-stone-200">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-700 block mb-2 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4 text-emerald-600" />
            <span>Smart Ayurvedic Cost-Saving Hacks</span>
          </span>
          <div className="space-y-1.5">
            {activeTier.costSavingTips.map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-stone-700 bg-stone-50 p-2.5 rounded-xl border border-stone-200/60 font-medium">
                <span className="text-emerald-700 font-bold">•</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
