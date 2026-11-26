import React, { useState } from 'react';
import { BookOpen, Search, Clock, Users, Flame, CheckCircle2, X, Sparkles, Filter } from 'lucide-react';
import { RECIPES } from '../data/ayurvedaData';
import { Recipe, DoshaType } from '../types';

export const RecipeHub: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDosha, setSelectedDosha] = useState<string>('All');
  const [activeRecipeModal, setActiveRecipeModal] = useState<Recipe | null>(null);

  const categories = ['All', 'Breakfast', 'Lunch', 'Beverages & Teas'];

  const filteredRecipes = RECIPES.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.ingredients.some(i => i.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (recipe.sanskritName && recipe.sanskritName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesDosha = selectedDosha === 'All' || recipe.doshaSuitability.includes(selectedDosha as any);

    return matchesSearch && matchesCategory && matchesDosha;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2">
          <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
          <span>Charaka Samhita Kitchen Laboratory</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Medicinal Ayurvedic Recipes
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Culinary alchemy combining the six tastes (Shad Rasa), therapeutic kitchen spices, and nutrient-dense whole ingredients to restore internal equilibrium.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-3xl border border-stone-200 shadow-xs mb-8 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by recipe name, ingredient (kitchari, haldi, ragi, moringa)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-stone-50 pl-10 pr-4 py-2.5 rounded-2xl border border-stone-200 text-xs font-medium focus:outline-emerald-600"
            />
          </div>

          {/* Dosha Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-600 whitespace-nowrap">Dosha:</span>
            <select
              value={selectedDosha}
              onChange={(e) => setSelectedDosha(e.target.value)}
              className="bg-stone-50 px-3 py-2.5 rounded-2xl border border-stone-200 text-xs font-semibold text-stone-800"
            >
              <option value="All">All Doshas (Tridoshic)</option>
              <option value="Vata">Vata Pacifying</option>
              <option value="Pitta">Pitta Pacifying</option>
              <option value="Kapha">Kapha Pacifying</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-stone-100">
          <span className="text-xs font-semibold text-stone-400 mr-1">Categories:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            onClick={() => setActiveRecipeModal(recipe)}
            className="group bg-white rounded-3xl border border-stone-200 p-6 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between hover:border-emerald-300"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {recipe.category}
                </span>
                <span className="text-xs font-semibold text-stone-500 font-mono">
                  ⏱️ {recipe.prepTime}
                </span>
              </div>

              <div>
                <h3 className="font-serif-ayur text-xl font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {recipe.title}
                </h3>
                {recipe.sanskritName && (
                  <p className="text-xs text-stone-500 italic mt-0.5">
                    {recipe.sanskritName}
                  </p>
                )}
              </div>

              {/* Dosha Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {recipe.doshaSuitability.map((d, i) => (
                  <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                    {d} Friendly
                  </span>
                ))}
              </div>

              {/* Macros Summary */}
              <div className="grid grid-cols-3 gap-2 bg-stone-50 p-2.5 rounded-2xl border border-stone-100 text-center text-xs">
                <div>
                  <span className="text-[10px] text-stone-400 block">Energy</span>
                  <span className="font-bold text-stone-800">{recipe.calories} kcal</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block">Protein</span>
                  <span className="font-bold text-emerald-800">{recipe.protein}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block">Fiber/Carbs</span>
                  <span className="font-bold text-stone-800">{recipe.carbs}</span>
                </div>
              </div>

              {/* Benefits list preview */}
              <p className="text-xs text-stone-600 line-clamp-2">
                {recipe.benefits[0]}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 mt-4 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:translate-x-0.5 transition-transform">
              <span>View Recipe & Steps</span>
              <span>→</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {activeRecipeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
            {/* Header */}
            <div className="relative bg-linear-to-r from-emerald-800 to-teal-800 text-white p-6 rounded-t-3xl">
              <button
                onClick={() => setActiveRecipeModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {activeRecipeModal.category} Recipe
              </span>
              <h3 className="font-serif-ayur text-2xl font-bold mt-1">
                {activeRecipeModal.title}
              </h3>
              {activeRecipeModal.sanskritName && (
                <p className="text-xs text-emerald-100 italic">
                  {activeRecipeModal.sanskritName}
                </p>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 text-stone-700 text-sm">
              {/* Nutritional Info Banner */}
              <div className="grid grid-cols-4 gap-2 bg-stone-50 p-3.5 rounded-2xl border border-stone-200 text-center text-xs">
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Calories</span>
                  <span className="font-bold text-stone-900">{activeRecipeModal.calories} kcal</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Protein</span>
                  <span className="font-bold text-emerald-800">{activeRecipeModal.protein}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Carbs</span>
                  <span className="font-bold text-stone-900">{activeRecipeModal.carbs}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 block uppercase font-bold">Healthy Fats</span>
                  <span className="font-bold text-stone-900">{activeRecipeModal.fats}</span>
                </div>
              </div>

              {/* Key Micronutrients */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-700 block mb-1.5">
                  Key Micronutrients & Rasas
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeRecipeModal.keyMicronutrients.map((micro, idx) => (
                    <span key={idx} className="bg-teal-50 text-teal-900 border border-teal-200 px-2.5 py-0.5 rounded-md text-xs font-semibold">
                      {micro}
                    </span>
                  ))}
                  {activeRecipeModal.shadRasa.map((rasa, idx) => (
                    <span key={idx} className="bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-md text-xs font-semibold">
                      {rasa}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-2">
                  Medicinal Ingredients
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeRecipeModal.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{ing}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-2">
                  Step-by-Step Preparation
                </h4>
                <ol className="space-y-2">
                  {activeRecipeModal.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0 text-[11px]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Ayurvedic Physician Note */}
              <div className="bg-amber-50/80 p-4 rounded-2xl border border-amber-300 text-xs text-amber-950 font-medium">
                <strong>Ayurvedic Principle:</strong> {activeRecipeModal.ayurvedicNote}
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => setActiveRecipeModal(null)}
                  className="px-5 py-2 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
