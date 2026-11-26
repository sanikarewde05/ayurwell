import React, { useState } from 'react';
import { Coffee, Wind, Flame, Mountain, Sparkles, Clock, CheckCircle2, Heart } from 'lucide-react';
import { DoshaType } from '../types';

interface BreakfastPlannerProps {
  currentDosha: DoshaType;
}

export const BreakfastPlanner: React.FC<BreakfastPlannerProps> = ({ currentDosha }) => {
  const [activeDoshaTab, setActiveDoshaTab] = useState<'Vata' | 'Pitta' | 'Kapha'>('Vata');

  const breakfastOptions = {
    Vata: {
      philosophy: "Vata breakfast must be warm, moist, grounding, and rich in healthy fats (cow ghee or sesame oil) to pacify cold and dry qualities.",
      bestTiming: "07:30 AM – 08:30 AM (Eat before extreme hunger causes lightheadedness)",
      meals: [
        {
          title: "Warm Spiced Ragi or Oat Porridge",
          desc: "Rolled oats or ragi flour cooked in warm almond milk, enriched with 1 tsp Cow Ghee, cinnamon, chopped Medjool dates, and soaked peeled almonds.",
          calories: "310 kcal",
          prepTime: "12 mins",
          benefits: "Grounds erratic morning nerves, nourishes Asthi Dhatu (bone tissue), provides sustained warmth."
        },
        {
          title: "Steamed Vegetable Poha with Roasted Peanuts",
          desc: "Flattened rice sautéed with mustard seeds, cumin, green peas, carrots, and roasted peanuts, finished with ghee and fresh cilantro.",
          calories: "285 kcal",
          prepTime: "15 mins",
          benefits: "Easy to digest for Vishamagni; grounding carbohydrates prevent morning anxiety."
        },
        {
          title: "Warm Rice & Mung Kanji (Congee)",
          desc: "Slow-simmered rice and split yellow moong broth seasoned with grated ginger, cumin, rock salt, and a dash of ghee.",
          calories: "220 kcal",
          prepTime: "20 mins",
          benefits: "The ultimate gentle digestive balm; rekindles weak morning digestive fire without gas."
        }
      ],
      beverages: ["Warm ginger-cinnamon tea with raw jaggery", "Golden turmeric milk", "Warm water with lemon & raw honey"]
    },
    Pitta: {
      philosophy: "Pitta breakfast must be cooling, sweet, grounding, and moderately substantial to tame intense hunger (Tikshnagni) without triggering acidity.",
      bestTiming: "07:00 AM – 08:00 AM (Never delay or skip breakfast to prevent irritability and bile reflux)",
      meals: [
        {
          title: "Cardamom Stewed Sweet Pears & Soaked Chia",
          desc: "Sweet ripe pears gently stewed with green cardamom and a pinch of saffron, topped with soaked chia seeds and pumpkin seeds.",
          calories: "240 kcal",
          prepTime: "10 mins",
          benefits: "Deeply cools internal liver fire (Ranjaka Pitta), relieves morning acidity, gentle on stomach mucosa."
        },
        {
          title: "Coconut & Rava Upma with Curry Leaves",
          desc: "Lightly roasted semolina tempered with mild curry leaves, grated fresh coconut, green beans, and cow ghee (no green chilies).",
          calories: "290 kcal",
          prepTime: "15 mins",
          benefits: "Fresh coconut provides cooling medium-chain fats that calm stomach lining."
        },
        {
          title: "Sweet Saffron Rice Pudding (Kheer)",
          desc: "Aged Basmati rice simmered in sweet A2 cow milk with cardamom, saffron threads, and crushed pistachios (sweetened with raw sugar).",
          calories: "320 kcal",
          prepTime: "18 mins",
          benefits: "Brimhana (tissue nourishing); cools hyperacidic stomach and sustains physical energy."
        }
      ],
      beverages: ["Fennel-coriander cooling tea", "Fresh sweet pomegranate juice", "Rose petal (Gulkand) milk"]
    },
    Kapha: {
      philosophy: "Kapha breakfast must be light, dry, warm, and pungent with digestive spices to sweep away morning lethargy, congestion, and slow metabolism (Mandagni).",
      bestTiming: "08:30 AM – 09:30 AM (Eat only when true, genuine hunger appears; intermittent fasting is often beneficial)",
      meals: [
        {
          title: "Roasted Moong Dal & Methi Chilla",
          desc: "Crisp savory pancakes made of soaked yellow moong batter and fenugreek leaves, served with zesty fresh mint-ginger chutney.",
          calories: "210 kcal",
          prepTime: "12 mins",
          benefits: "High protein, light, scraping (Lekhana) action clears mucus and promotes insulin sensitivity."
        },
        {
          title: "Warm Stewed Apples with Cloves & Black Pepper",
          desc: "Crisp tart apples simmered with water, 2 cloves, cinnamon stick, and a crack of black pepper (no added sweeteners).",
          calories: "140 kcal",
          prepTime: "8 mins",
          benefits: "Stimulates sluggish sluggish metabolism, gently ignites Agni without adding heavy calories."
        },
        {
          title: "Barley (Yava) & Vegetable Upma",
          desc: "Roasted cracked barley cooked with mustard seeds, turmeric, green beans, and lots of grated ginger (minimal oil).",
          calories: "230 kcal",
          prepTime: "15 mins",
          benefits: "Barley is the premier Kapha-pacifying grain celebrated by Charaka for weight balance and lipid reduction."
        }
      ],
      beverages: ["Spicy Dry Ginger (Sunthi) & Tulsi tea with honey", "Black pepper & lemon warm water", "Cinnamon-Methi tea"]
    }
  };

  const activeData = breakfastOptions[activeDoshaTab];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
          <Coffee className="w-3.5 h-3.5 text-amber-700" />
          <span>Ignite Jatharagni at Sunrise</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Dosha-Wise Breakfast Planner
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Breakfast sets the digestive tone for your entire day. Choose your constitution to unlock morning meals engineered to ignite metabolic fire without aggravating your dominant dosha.
        </p>
      </div>

      {/* Dosha Selector Tabs */}
      <div className="flex justify-center gap-3 mb-8">
        {[
          { id: 'Vata', label: 'Vata Constitution', icon: Wind, color: 'text-amber-700' },
          { id: 'Pitta', label: 'Pitta Constitution', icon: Flame, color: 'text-rose-700' },
          { id: 'Kapha', label: 'Kapha Constitution', icon: Mountain, color: 'text-emerald-700' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeDoshaTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveDoshaTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-emerald-800 text-white shadow-md'
                  : 'bg-white hover:bg-stone-50 text-stone-700 border border-stone-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-300' : tab.color}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200 space-y-6">
        {/* Philosophy & Timing Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200/80">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
              Ayurvedic Breakfast Philosophy for {activeDoshaTab}
            </span>
            <p className="text-xs text-stone-700 mt-1 leading-relaxed">
              {activeData.philosophy}
            </p>
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-700" />
              <span>Ideal Morning Time Window</span>
            </span>
            <p className="text-xs font-semibold text-emerald-950 mt-1">
              {activeData.bestTiming}
            </p>
          </div>
        </div>

        {/* Recommended Breakfast Recipes */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-4">
            Curated Morning Meals ({activeData.meals.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeData.meals.map((meal, idx) => (
              <div key={idx} className="border border-stone-200 rounded-2xl p-5 bg-stone-50/60 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      {meal.calories}
                    </span>
                    <span className="text-stone-500 font-mono text-[11px]">
                      ⏱️ {meal.prepTime}
                    </span>
                  </div>
                  <h4 className="font-serif-ayur text-base font-bold text-stone-900">
                    {meal.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {meal.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-200/60 text-[11px] text-emerald-900 font-medium">
                  <strong>Benefit:</strong> {meal.benefits}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Morning Herbal Elixirs */}
        <div className="pt-2 border-t border-stone-200">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-700 block mb-2">
            Complementary Morning Teas & Elixirs
          </span>
          <div className="flex flex-wrap gap-2">
            {activeData.beverages.map((bev, idx) => (
              <span key={idx} className="bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>{bev}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
