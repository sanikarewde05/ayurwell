import React from 'react';
import { Leaf, Award, Heart, GraduationCap, ShieldCheck } from 'lucide-react';
import { SYNOPSIS_DETAILS } from '../data/ayurvedaData';

interface FooterProps {
  onOpenSynopsis: () => void;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSynopsis, setActiveTab }) => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-14 pb-10 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-800">
          {/* Brand & Project Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-600 to-teal-800 flex items-center justify-center shadow-md">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif-ayur text-2xl font-bold tracking-tight text-white">
                AyurWell
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Intelligent Ayurvedic Diet Planning and Nutrient Analysis System. Combining the timeless wisdom of Charaka Samhita with modern precision nutritional science.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={onOpenSynopsis}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>View Academic Project Synopsis</span>
              </button>
            </div>
          </div>

          {/* Quick Module Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Core Modules
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-400">
              <li>
                <button onClick={() => setActiveTab('quiz')} className="hover:text-white transition-colors cursor-pointer">
                  Dosha Assessment (Prakriti)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('disease')} className="hover:text-white transition-colors cursor-pointer">
                  Women's Health (PCOS, Pregnancy)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('viruddha')} className="hover:text-white transition-colors cursor-pointer">
                  Food Compatibility (Viruddha Ahara)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calculator')} className="hover:text-white transition-colors cursor-pointer">
                  Ayurvedic Nutrition Score
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('deficiency')} className="hover:text-white transition-colors cursor-pointer">
                  Nutrient Deficiency Predictor
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('seasonal')} className="hover:text-white transition-colors cursor-pointer">
                  Ritucharya (6 Seasons)
                </button>
              </li>
            </ul>
          </div>

          {/* College Project Credits */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Capstone Project</span>
            </div>
            <div className="text-xs text-stone-400 space-y-1 leading-relaxed">
              <p className="font-bold text-stone-200">{SYNOPSIS_DETAILS.college}</p>
              <p className="text-[11px] text-stone-500">{SYNOPSIS_DETAILS.degree} • Academic Year {SYNOPSIS_DETAILS.academicYear}</p>
              <div className="pt-2">
                <span className="font-semibold text-stone-300 block mb-0.5">Project Team Members:</span>
                <p className="text-[11px] text-stone-400">
                  • Shivani Sanjay Mishra (Roll No. 261730)<br />
                  • Sneha Ajay Dubey (Roll No. 261726)<br />
                  • Sanika Vilas Rewde (Roll No. 261732)
                </p>
              </div>
              <p className="pt-1 text-[11px] text-emerald-300">
                <strong>Project Guide:</strong> {SYNOPSIS_DETAILS.guide}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimers */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>
            © 2026–2027 AyurWell System. Developed for academic submission at Thakur College of Science & Commerce.
          </p>
          <div className="flex items-center gap-1.5 text-stone-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Ayurvedic Preventive Wellness Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
