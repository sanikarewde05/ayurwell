import React, { useState } from 'react';
import { Sparkles, Quote, RefreshCw, CheckCircle2, BookOpen, Heart, Shield } from 'lucide-react';
import { DAILY_TIPS } from '../data/ayurvedaData';

export const DailyTips: React.FC = () => {
  const [selectedTipIndex, setSelectedTipIndex] = useState<number>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const currentTip = DAILY_TIPS[selectedTipIndex];

  const handleNextTip = () => {
    setSelectedTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
  };

  const nityaFoods = [
    { name: "Shali Rice (Aged Basmati)", desc: "Sweet, cooling, easy to assimilate without mucus" },
    { name: "Mudga (Split Moong Dal)", desc: "Lightest lentil for Agni, high protein and tridoshic" },
    { name: "Saindhava Lavana (Rock Salt)", desc: "Pure pink mineral salt; does not retain water or heat" },
    { name: "Amalaki (Amla)", desc: "Richest Vitamin C, potent Rasayana for longevity" },
    { name: "Yava (Barley)", desc: "Reduces Kapha and fat, clears urinary tracts" },
    { name: "Go-Ghrita (Desi Cow Ghee)", desc: "Ignites digestive fire, carries nutrients across cell membranes" },
    { name: "Antariksha Jala (Pure Clean Water)", desc: "Sipped warm throughout the day" },
    { name: "Madhu (Raw Honey)", desc: "Scrapes excess Kapha and fat when taken unheated" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          <span>Nitya Ahara & Ancient Shloka Wisdom</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Daily Ayurvedic Health Wisdom
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Timeless healing pearls from Charaka Samhita, Sushruta Samhita, and Ashtanga Hridaya to elevate your daily conscious living.
        </p>
      </div>

      {/* Featured Quote / Daily Tip Card */}
      <div className="bg-linear-to-br from-emerald-950 via-teal-900 to-emerald-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Quote className="w-3.5 h-3.5" />
            <span>Featured Wisdom • {currentTip.source}</span>
          </div>

          <blockquote className="font-serif-ayur text-2xl sm:text-3xl font-extrabold text-amber-100 leading-snug">
            "{currentTip.quote}"
          </blockquote>

          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-xs sm:text-sm text-emerald-100 leading-relaxed font-normal">
            <strong className="text-white block mb-1 uppercase tracking-wider text-xs">Practical Daily Application:</strong>
            {currentTip.tip}
          </div>

          <div className="pt-2">
            <button
              onClick={handleNextTip}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Next Wisdom Card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Nitya Sevaniya Ahara (Foods Suitable for Daily Consumption) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-6">
        <div className="border-b border-stone-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            Charaka Samhita Sutrasthana (Chapter 5)
          </span>
          <h3 className="font-serif-ayur text-2xl font-bold text-stone-900 mt-1">
            Nitya Sevaniya Ahara (Daily Essential Superfoods)
          </h3>
          <p className="text-xs text-stone-500 mt-1">
            Foods recommended by Charaka to be consumed every single day without exception for lifelong vitality (Ojas).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {nityaFoods.map((food, idx) => (
            <div key={idx} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all space-y-1">
              <span className="text-xs font-bold text-stone-900 block font-serif-ayur">
                {food.name}
              </span>
              <p className="text-[11px] text-stone-600 leading-relaxed">
                {food.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
