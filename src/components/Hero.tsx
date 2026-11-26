import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Heart, 
  ShieldAlert, 
  Calendar, 
  Calculator, 
  CheckCircle, 
  Activity,
  Award,
  Leaf
} from 'lucide-react';
import { DoshaType, SeasonInfo } from '../types';

interface HeroProps {
  onStartQuiz: () => void;
  onExploreDisease: () => void;
  onOpenViruddha: () => void;
  onOpenCalc: () => void;
  onOpenSeasonal: () => void;
  currentDosha: DoshaType;
  currentSeason: SeasonInfo;
}

export const Hero: React.FC<HeroProps> = ({
  onStartQuiz,
  onExploreDisease,
  onOpenViruddha,
  onOpenCalc,
  onOpenSeasonal,
  currentDosha,
  currentSeason
}) => {
  return (
    <div className="relative overflow-hidden py-10 sm:py-16">
      {/* Background herbal ambient glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-linear-to-b from-emerald-100/50 via-amber-50/40 to-transparent blur-3xl -z-10 rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs font-semibold shadow-2xs">
            <Sparkles className="w-4 h-4 text-emerald-700 animate-pulse" />
            <span>Harmonizing Classical Charaka Samhita with Modern Nutritional Science</span>
          </div>

          <h1 className="font-serif-ayur text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Intelligent Ayurvedic <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-800 via-teal-700 to-amber-700">
              Diet Planning & Nutrient Analysis
            </span>
          </h1>

          <p className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Personalized disease-specific nutrition, specialized Women’s Health protocols (PCOS, Pregnancy, Menopause, Anemia), 
            Viruddha Ahara food compatibility detection, and Ritucharya seasonal living.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onStartQuiz}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-linear-to-r from-emerald-700 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-semibold text-sm shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Discover Your Dosha Prakriti</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={onExploreDisease}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm border border-stone-300 shadow-2xs hover:border-emerald-600 transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4 text-rose-600" />
              <span>Explore Women’s & Disease Plans</span>
            </button>
          </div>
        </div>

        {/* Live Ayurvedic Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12 sm:mt-16">
          {/* Card 1: Your Active Dosha State */}
          <div 
            onClick={onStartQuiz}
            className="group glass-card rounded-3xl p-6 border border-stone-200/90 hover:border-emerald-400 hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100/50 rounded-full blur-xl -z-10 group-hover:scale-150 transition-transform" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                Prakriti Constitution
              </span>
              <Activity className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-ayur text-2xl font-bold text-stone-900">{currentDosha}</span>
                <span className="text-xs text-stone-500 font-medium">dominant</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Take our 10-question pulse assessment to evaluate your Vata, Pitta, and Kapha percentage.
              </p>
              <div className="pt-2 text-xs font-semibold text-emerald-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                <span>Start Dosha Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 2: Current Seasonal Ritucharya */}
          <div 
            onClick={onOpenSeasonal}
            className="group glass-card rounded-3xl p-6 border border-stone-200/90 hover:border-amber-400 hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-100/50 rounded-full blur-xl -z-10 group-hover:scale-150 transition-transform" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                Current Season (Ritucharya)
              </span>
              <Calendar className="w-5 h-5 text-amber-600" />
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-ayur text-2xl font-bold text-stone-900">{currentSeason.sanskritName}</span>
                <span className="text-xs text-amber-700 font-medium">({currentSeason.englishName})</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                {currentSeason.doshaState.prakopa}. Align your meals to protect your internal Agni fire.
              </p>
              <div className="pt-2 text-xs font-semibold text-amber-800 flex items-center gap-1 group-hover:gap-2 transition-all">
                <span>View Seasonal Diet Chart</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 3: Viruddha Ahara (Food Incompatibility) */}
          <div 
            onClick={onOpenViruddha}
            className="group glass-card rounded-3xl p-6 border border-stone-200/90 hover:border-rose-400 hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100/40 rounded-full blur-xl -z-10 group-hover:scale-150 transition-transform" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-800 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                Food Safety Checker
              </span>
              <ShieldAlert className="w-5 h-5 text-rose-600" />
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-ayur text-2xl font-bold text-stone-900">Viruddha Ahara</span>
                <span className="text-xs text-rose-600 font-medium">toxic pairings</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Avoid toxic combinations like Milk + Citrus, Honey + Ghee (1:1), and Night Curd that generate Ama.
              </p>
              <div className="pt-2 text-xs font-semibold text-rose-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                <span>Check Your Meal Pairing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-white/70 p-4 rounded-2xl border border-stone-200/60 shadow-2xs">
            <span className="font-serif-ayur text-2xl font-bold text-emerald-800">5+</span>
            <p className="text-xs font-medium text-stone-600 mt-1">Women’s Health Protocols</p>
          </div>
          <div className="bg-white/70 p-4 rounded-2xl border border-stone-200/60 shadow-2xs">
            <span className="font-serif-ayur text-2xl font-bold text-emerald-800">6</span>
            <p className="text-xs font-medium text-stone-600 mt-1">Ritucharya Seasons Tracked</p>
          </div>
          <div className="bg-white/70 p-4 rounded-2xl border border-stone-200/60 shadow-2xs">
            <span className="font-serif-ayur text-2xl font-bold text-emerald-800">100%</span>
            <p className="text-xs font-medium text-stone-600 mt-1">Charaka Samhita Compliant</p>
          </div>
          <div className="bg-white/70 p-4 rounded-2xl border border-stone-200/60 shadow-2xs">
            <span className="font-serif-ayur text-2xl font-bold text-emerald-800">₹80/day</span>
            <p className="text-xs font-medium text-stone-600 mt-1">Budget Meals Starting At</p>
          </div>
        </div>
      </div>
    </div>
  );
};
