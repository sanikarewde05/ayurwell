import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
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

  // Check custom pair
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-semibold mb-2">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
          <span>Charaka Samhita Classical Food Safety</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Food Compatibility Checker (Viruddha Ahara)
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          According to Ayurveda, two wholesome foods can become violently toxic when combined, cooked improperly, or eaten at the wrong time, generating stubborn metabolic Ama.
        </p>
      </div>

      {/* Interactive Food Combination Simulator */}
      <div className="bg-linear-to-br from-emerald-900 via-teal-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Interactive Pairing Analyzer
          </span>
          <h3 className="font-serif-ayur text-2xl font-bold">
            Test Two Foods for Viruddha Ahara Compatibility
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-stone-800 text-left pt-2">
            <div>
              <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1.5">
                First Food or Practice
              </label>
              <select
                value={testerItem1}
                onChange={(e) => setTesterItem1(e.target.value)}
                className="w-full bg-white px-3.5 py-3 rounded-xl border border-emerald-300 text-sm font-semibold shadow-xs"
              >
                {foodOptions.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1.5">
                Second Food or Condition
              </label>
              <select
                value={testerItem2}
                onChange={(e) => setTesterItem2(e.target.value)}
                className="w-full bg-white px-3.5 py-3 rounded-xl border border-emerald-300 text-sm font-semibold shadow-xs"
              >
                {foodOptions.map((f, i) => (
                  <option key={i} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={evaluateCustomPair}
            className="mt-4 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            Analyze Compatibility
          </button>
        </div>
      </div>

      {/* Main Grid: Pair Details and Classical List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Detail Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200 space-y-6">
          {selectedPair ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  selectedPair.severity === 'Severe' 
                    ? 'bg-rose-100 text-rose-800 border border-rose-300' 
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {selectedPair.severity} Incompatibility
                </span>
                <span className="text-xs font-mono font-semibold text-stone-500">
                  {selectedPair.viruddhaType}
                </span>
              </div>

              {/* Opposing Items Header */}
              <div className="flex items-center justify-center gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-200 text-center">
                <span className="font-bold text-sm text-stone-900">{selectedPair.foodA}</span>
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                  + DOES NOT MIX +
                </span>
                <span className="font-bold text-sm text-stone-900">{selectedPair.foodB}</span>
              </div>

              {/* Classical Explanation */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Ayurvedic Mechanism (Why it Conflicts)</span>
                </h4>
                <p className="text-xs text-stone-700 leading-relaxed bg-amber-50/50 p-4 rounded-xl border border-amber-200/60">
                  {selectedPair.reason}
                </p>
              </div>

              {/* Health Effect */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-rose-600" />
                  <span>Pathological Health Consequences</span>
                </h4>
                <p className="text-xs text-rose-950 leading-relaxed bg-rose-50/50 p-4 rounded-xl border border-rose-200/60 font-medium">
                  {selectedPair.healthEffect}
                </p>
              </div>

              {/* Antidote / Corrective Action */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-emerald-600" />
                  <span>Ayurvedic Antidote & Safe Alternative</span>
                </h4>
                <p className="text-xs text-emerald-950 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/60 font-medium">
                  {selectedPair.ayurvedicRemedy}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto text-emerald-700">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h4 className="font-serif-ayur text-xl font-bold text-stone-900">
                Compatible / Safe Combination!
              </h4>
              <p className="text-xs text-stone-600 max-w-md mx-auto">
                No classical Viruddha Ahara conflicts detected for these items in Charaka Samhita. These foods may be safely consumed together provided Jatharagni is normal.
              </p>
            </div>
          )}
        </div>

        {/* Right: Master Directory of Classical Incompatibilities */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
              Classical Incompatible Pairs ({INCOMPATIBLE_PAIRS.length})
            </span>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search milk, fish, honey, curd, melons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white pl-9 pr-4 py-2 rounded-xl border border-stone-200 text-xs font-medium focus:outline-emerald-600"
            />
          </div>

          <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
            {filteredList.map((pair, idx) => {
              const isSelected = selectedPair?.foodA === pair.foodA && selectedPair?.foodB === pair.foodB;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedPair(pair)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 shadow-xs'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-stone-900 mb-1">
                    <span>{pair.foodA} + {pair.foodB}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      pair.severity === 'Severe' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {pair.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 line-clamp-2">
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
