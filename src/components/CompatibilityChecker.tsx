import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  Flame, 
  Leaf, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { INCOMPATIBLE_PAIRS } from '../data/ayurvedaData';
import { IncompatiblePair } from '../types';

export const CompatibilityChecker: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPair, setSelectedPair] = useState<IncompatiblePair | null>(INCOMPATIBLE_PAIRS[0]);
  const [testerItem1, setTesterItem1] = useState('Milk (Ksheera)');
  const [testerItem2, setTesterItem2] = useState('Sour Fruits & Citrus (Amla / Nimbu)');

  const foodOptions = [
    "Milk (Ksheera)",
    "Sour Fruits & Citrus (Amla / Nimbu)",
    "Fish or Sea Food (Matsya)",
    "Equal Proportions Honey & Ghee",
    "Honey + Ghee (1:1 Ratio)",
    "Heated / Cooked Honey (Madhu)",
    "Banana (Kadali)",
    "Curd / Yogurt (Dahi)",
    "Eaten at Night (Nishi Nishiddha)",
    "Melons (Watermelon / Musk Melon)",
    "Nightshades (Tomato, Potato, Eggplant)",
    "Dairy Products (Cream, Cheese, Milk)",
    "Radish (Mooli)",
    "Iced Water",
    "Hot Oily Meals",
    "Fresh Sweet Apple",
    "Warm Basmati Rice",
    "Yellow Moong Dal",
    "Desi Cow Ghee (Unequal proportion)"
  ];

  const filteredList = INCOMPATIBLE_PAIRS.filter(p => 
    p.foodA.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.foodB.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.viruddhaType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const evaluateCustomPair = () => {
    const found = INCOMPATIBLE_PAIRS.find(p => 
      (p.foodA.toLowerCase().includes(testerItem1.toLowerCase()) && p.foodB.toLowerCase().includes(testerItem2.toLowerCase())) ||
      (p.foodA.toLowerCase().includes(testerItem2.toLowerCase()) && p.foodB.toLowerCase().includes(testerItem1.toLowerCase()))
    );

    if (found) {
      setSelectedPair(found);
    } else {
      setSelectedPair(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#103522] border border-[#C5A059]/40 text-[#F3E5AB] text-xs font-bold shadow-md">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-serif-classical">॥ विरुद्धाहार विवेकः ॥</span>
          <span className="text-white/40">•</span>
          <span>Charaka Samhita Classical Food Safety</span>
        </div>
        <h2 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#0D2619]">
          Food Compatibility Checker (Viruddha Ahara)
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4F44] font-marcellus leading-relaxed">
          According to Ayurveda, two wholesome foods can become violently toxic when combined, cooked improperly, or eaten at the wrong time, generating stubborn metabolic Ama.
        </p>
      </div>

      {/* Royal Interactive Pairing Simulator Banner */}
      <div className="ayur-card-royal p-7 sm:p-10 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="text-xs font-black uppercase tracking-widest text-[#D4AF37] font-serif-classical">
            Interactive Pairing Analyzer
          </span>
          <h3 className="font-serif-royal text-2xl sm:text-3xl font-extrabold text-[#F8F4EC]">
            Test Two Foods for Incompatibility (Viruddha)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
            <div>
              <label className="block text-xs font-black text-[#E5C583] uppercase tracking-wider mb-2 font-serif-classical">
                Primary Ingredient / Action
              </label>
              <select
                value={testerItem1}
                onChange={(e) => setTesterItem1(e.target.value)}
                className="w-full bg-[#FAF5E8] text-[#1B150F] px-4 py-3.5 rounded-2xl border border-[#C5A059] text-xs sm:text-sm font-bold shadow-md focus:outline-none"
              >
                {foodOptions.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#E5C583] uppercase tracking-wider mb-2 font-serif-classical">
                Secondary Ingredient / Condition
              </label>
              <select
                value={testerItem2}
                onChange={(e) => setTesterItem2(e.target.value)}
                className="w-full bg-[#FAF5E8] text-[#1B150F] px-4 py-3.5 rounded-2xl border border-[#C5A059] text-xs sm:text-sm font-bold shadow-md focus:outline-none"
              >
                {foodOptions.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={evaluateCustomPair}
            className="btn-gold mt-4 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider shadow-xl cursor-pointer"
          >
            Analyze Combination
          </button>
        </div>
      </div>

      {/* Main Grid: Pair Details and Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Detail Card */}
        <div className="lg:col-span-7 ayur-card p-6 sm:p-10 border-[#C5A059]/60 shadow-2xl bg-white space-y-6">
          {selectedPair ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C5A059]/30">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border ${
                  selectedPair.severity === 'Severe' 
                    ? 'bg-rose-100 text-rose-900 border-rose-300' 
                    : 'bg-amber-100 text-amber-900 border-amber-300'
                }`}>
                  {selectedPair.severity} Incompatibility
                </span>
                <span className="text-xs font-serif-classical font-bold text-[#8A641B]">
                  {selectedPair.viruddhaType}
                </span>
              </div>

              {/* Opposing items banner */}
              <div className="flex flex-wrap items-center justify-center gap-3 p-5 bg-[#FAF5E8] rounded-2xl border border-[#C5A059]/40 text-center">
                <span className="font-serif-royal font-bold text-sm sm:text-base text-[#0D2619]">{selectedPair.foodA}</span>
                <span className="text-xs font-black text-rose-800 bg-rose-100 border border-rose-300 px-3 py-1 rounded-full uppercase tracking-wider">
                  ⚡ CONFLICTS WITH ⚡
                </span>
                <span className="font-serif-royal font-bold text-sm sm:text-base text-[#0D2619]">{selectedPair.foodB}</span>
              </div>

              {/* Classical Explanation */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#0D2619] flex items-center gap-2 font-serif-classical">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Ayurvedic Pathological Mechanism</span>
                </h4>
                <p className="text-xs text-[#4A3F35] leading-relaxed bg-[#FDFBF7] p-4.5 rounded-xl border border-[#C5A059]/30 font-marcellus">
                  {selectedPair.reason}
                </p>
              </div>

              {/* Health Effect */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-rose-900 flex items-center gap-2 font-serif-classical">
                  <Flame className="w-4 h-4 text-rose-600" />
                  <span>Toxic Consequence (Ama Accumulation)</span>
                </h4>
                <p className="text-xs text-rose-950 leading-relaxed bg-rose-50/70 p-4.5 rounded-xl border border-rose-200 font-bold font-marcellus">
                  {selectedPair.healthEffect}
                </p>
              </div>

              {/* Antidote */}
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-950 flex items-center gap-2 font-serif-classical">
                  <Leaf className="w-4 h-4 text-emerald-700" />
                  <span>Classical Antidote & Safe Alternative</span>
                </h4>
                <p className="text-xs text-emerald-950 leading-relaxed bg-emerald-50/70 p-4.5 rounded-xl border border-emerald-200 font-bold font-marcellus">
                  {selectedPair.ayurvedicRemedy}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-700 shadow-md">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-serif-royal text-2xl font-bold text-[#0D2619]">
                Safe & Wholesome Combination!
              </h4>
              <p className="text-xs text-[#5C4F44] max-w-md mx-auto font-marcellus">
                No classical Viruddha Ahara conflicts detected for these items in Charaka Samhita. These foods may be safely consumed together provided Jatharagni is normal.
              </p>
            </div>
          )}
        </div>

        {/* Right Classical Directory */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-[#8A641B] block px-1 font-serif-classical">
            Classical Directory ({INCOMPATIBLE_PAIRS.length} Rules)
          </span>

          <div className="relative">
            <Search className="w-4 h-4 text-[#8A641B] absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search milk, fish, honey, curd, melons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white pl-10 pr-4 py-3 rounded-2xl border border-[#C5A059]/40 text-xs font-bold text-[#1B150F] focus:outline-none focus:border-[#B8892E] shadow-xs"
            />
          </div>

          <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
            {filteredList.map((pair, idx) => {
              const isSelected = selectedPair?.foodA === pair.foodA && selectedPair?.foodB === pair.foodB;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedPair(pair)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#B8892E] bg-[#FAF5E8] shadow-md ring-2 ring-[#C5A059]/30'
                      : 'border-[#C5A059]/30 bg-white hover:border-[#B8892E]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#0D2619] mb-1 font-serif-royal">
                    <span>{pair.foodA} + {pair.foodB}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-black ${
                      pair.severity === 'Severe' ? 'bg-rose-100 text-rose-900' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {pair.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5C4F44] line-clamp-2 font-marcellus">
                    {pair.healthEffect}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
