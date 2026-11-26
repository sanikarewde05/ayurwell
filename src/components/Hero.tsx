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
  Flame,
  Wind,
  Mountain,
  Compass,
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
    <div className="relative overflow-hidden pt-8 pb-16 sm:py-20">
      {/* Decorative Golden Mandala Glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-linear-to-b from-[#C5A059]/15 via-[#103522]/10 to-transparent blur-3xl -z-10 rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sanskrit Invocatory Badge */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#103522] border border-[#C5A059]/40 text-[#F3E5AB] text-xs font-bold shadow-lg shadow-emerald-950/20">
            <span className="text-[#D4AF37] font-serif-classical">॥ यत् पिण्डे तद् ब्रह्माण्डे ॥</span>
            <span className="text-white/40">•</span>
            <span className="font-marcellus tracking-wide">Classical Charaka Samhita & Precision Nutritional Science</span>
          </div>

          <h1 className="font-serif-royal text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0D2619] tracking-tight leading-[1.12]">
            Holistic Ayurvedic <br />
            <span className="text-gold-gradient font-black">
              Diet & Nutrient Analysis
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#4A3F35] font-normal leading-relaxed max-w-2xl mx-auto font-marcellus">
            Reclaim your innate biological harmony through constitutional Dosha planning, dedicated <strong>Women's Health protocols</strong> (PCOS, Pregnancy, Menopause, Anemia), toxic <strong>Viruddha Ahara</strong> detection, and <strong>Ritucharya</strong> seasonal eating.
          </p>

          {/* Action Buttons with Gold & Deep Forest Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              onClick={onStartQuiz}
              className="btn-gold flex items-center gap-2 px-7 py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider font-extrabold cursor-pointer group"
            >
              <Compass className="w-4 h-4 text-stone-950 group-hover:rotate-45 transition-transform" />
              <span>Discover Your Prakriti Constitution</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={onExploreDisease}
              className="btn-forest flex items-center gap-2 px-7 py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider font-bold cursor-pointer"
            >
              <Heart className="w-4 h-4 text-rose-300" />
              <span>Explore Women’s & Disease Plans</span>
            </button>
          </div>
        </div>

        {/* Attention-Grabbing Tridosha Trio Interactive Showcase */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Vata / Prakriti */}
          <div 
            onClick={onStartQuiz}
            className="ayur-card p-6 sm:p-7 relative overflow-hidden group cursor-pointer border-[#C5A059]/40 hover:border-[#B8892E]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl -z-10 group-hover:scale-150 transition-transform" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#8A641B] bg-[#FAF0D7] px-3 py-1 rounded-lg border border-[#C5A059]/40 flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-amber-700" />
                <span>Prakriti Constitution</span>
              </span>
              <span className="text-xs font-mono font-bold text-stone-400">01 / TRIDOSHA</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-royal text-3xl font-extrabold text-[#0D2619]">{currentDosha}</span>
                <span className="text-xs font-bold text-[#A77A23]">Active Balance</span>
              </div>
              <p className="text-xs text-[#5C4F44] leading-relaxed">
                Evaluate your cellular ratio of <strong>Vata (Movement)</strong>, <strong>Pitta (Metabolism)</strong>, and <strong>Kapha (Structure)</strong> with our clinical pulse test.
              </p>
              <div className="pt-2 text-xs font-bold text-[#8A641B] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                <span>Begin 10-Step Dosha Pariksha</span>
                <ArrowRight className="w-4 h-4 text-[#8A641B]" />
              </div>
            </div>
          </div>

          {/* Card 2: Ritucharya Seasons */}
          <div 
            onClick={onOpenSeasonal}
            className="ayur-card p-6 sm:p-7 relative overflow-hidden group cursor-pointer border-[#C5A059]/40 hover:border-[#103522]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/20 rounded-full blur-2xl -z-10 group-hover:scale-150 transition-transform" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#103522] bg-[#E3EFE8] px-3 py-1 rounded-lg border border-[#103522]/30 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#103522]" />
                <span>Current Ritucharya</span>
              </span>
              <span className="text-xs font-mono font-bold text-stone-400">02 / SEASONS</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-royal text-3xl font-extrabold text-[#0D2619]">{currentSeason.sanskritName}</span>
                <span className="text-xs font-bold text-[#103522]">({currentSeason.englishName})</span>
              </div>
              <p className="text-xs text-[#5C4F44] leading-relaxed">
                {currentSeason.doshaState.prakopa}. Align your daily meal choices to preserve your internal digestive flame.
              </p>
              <div className="pt-2 text-xs font-bold text-[#103522] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                <span>View Seasonal Diet Chart</span>
                <ArrowRight className="w-4 h-4 text-[#103522]" />
              </div>
            </div>
          </div>

          {/* Card 3: Viruddha Ahara Safety */}
          <div 
            onClick={onOpenViruddha}
            className="ayur-card p-6 sm:p-7 relative overflow-hidden group cursor-pointer border-[#C5A059]/40 hover:border-[#B85D3B]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/20 rounded-full blur-2xl -z-10 group-hover:scale-150 transition-transform" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#8B3A22] bg-[#F9E8E2] px-3 py-1 rounded-lg border border-[#B85D3B]/30 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#8B3A22]" />
                <span>Viruddha Ahara</span>
              </span>
              <span className="text-xs font-mono font-bold text-stone-400">03 / BIO-TOXINS</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-royal text-3xl font-extrabold text-[#8B3A22]">Food Safety</span>
                <span className="text-xs font-bold text-[#8B3A22]">Toxic Pairings</span>
              </div>
              <p className="text-xs text-[#5C4F44] leading-relaxed">
                Prevent incompatible food pairings like Milk + Citrus, Honey + Ghee (1:1), and Night Curd from generating toxic Ama.
              </p>
              <div className="pt-2 text-xs font-bold text-[#8B3A22] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                <span>Test Food Pairings Now</span>
                <ArrowRight className="w-4 h-4 text-[#8B3A22]" />
              </div>
            </div>
          </div>
        </div>

        {/* Golden Vedic Metrics Banner */}
        <div className="mt-12 bg-linear-to-r from-[#0C2919] via-[#103822] to-[#0C2919] p-6 rounded-3xl border border-[#C5A059]/40 shadow-xl text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#C5A059]/20">
            <div className="pt-3 md:pt-0">
              <span className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-gold-light">5+</span>
              <p className="text-xs font-semibold text-[#E5C583] mt-1 font-marcellus">Women’s Health Protocols</p>
            </div>
            <div className="pt-3 md:pt-0">
              <span className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-gold-light">6</span>
              <p className="text-xs font-semibold text-[#E5C583] mt-1 font-marcellus">Ritucharya Seasons Tracked</p>
            </div>
            <div className="pt-3 md:pt-0">
              <span className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-gold-light">100%</span>
              <p className="text-xs font-semibold text-[#E5C583] mt-1 font-marcellus">Charaka Samhita Compliant</p>
            </div>
            <div className="pt-3 md:pt-0">
              <span className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-gold-light">₹80</span>
              <p className="text-xs font-semibold text-[#E5C583] mt-1 font-marcellus">Starting Daily Meal Budget</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
