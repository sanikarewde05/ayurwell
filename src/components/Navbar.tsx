import React, { useState } from 'react';
import { 
  Sparkles, 
  Leaf, 
  Calendar, 
  Heart, 
  ShieldAlert, 
  Calculator, 
  BookOpen, 
  Clock, 
  BarChart3, 
  Award, 
  User, 
  Menu, 
  X,
  Wallet,
  Coffee,
  HelpCircle
} from 'lucide-react';
import { DoshaType, UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile;
  onOpenProfile: () => void;
  onOpenSynopsis: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userProfile,
  onOpenProfile,
  onOpenSynopsis,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'quiz', label: 'Dosha Assessment', icon: Sparkles },
    { id: 'disease', label: 'Disease & Women\'s Health', icon: Heart },
    { id: 'viruddha', label: 'Food Compatibility', icon: ShieldAlert },
    { id: 'calculator', label: 'Nutrition Score', icon: Calculator },
    { id: 'deficiency', label: 'Deficiency Predictor', icon: HelpCircle },
    { id: 'seasonal', label: 'Ritucharya (Seasons)', icon: Calendar },
    { id: 'breakfast', label: 'Breakfasts', icon: Coffee },
    { id: 'budget', label: 'Budget Meals', icon: Wallet },
    { id: 'recipes', label: 'Recipes', icon: BookOpen },
    { id: 'timetable', label: 'Timetable & Alerts', icon: Clock },
    { id: 'analytics', label: 'Health Analytics', icon: BarChart3 },
  ];

  const getDoshaBadgeColor = (dosha: DoshaType) => {
    switch (dosha) {
      case 'Vata':
      case 'Vata-Pitta':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Pitta':
      case 'Pitta-Kapha':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'Kapha':
      case 'Vata-Kapha':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      default:
        return 'bg-purple-100 text-purple-800 border-purple-300';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200 shadow-xs">
      {/* Top Academic Banner */}
      <div className="bg-linear-to-r from-emerald-900 via-emerald-800 to-teal-900 text-emerald-100 px-4 py-1.5 text-xs font-medium flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-4xl truncate">
          <span className="bg-emerald-700/80 px-2 py-0.5 rounded text-[11px] font-semibold text-white tracking-wide">
            PROJECT SYNOPSIS
          </span>
          <span className="hidden sm:inline text-emerald-200">Thakur College of Science & Commerce (Autonomous) — B.Sc. IT (2026–2027)</span>
          <span className="sm:hidden">AyurWell: Ayurvedic Diet Planning System</span>
        </div>
        <button
          onClick={onOpenSynopsis}
          className="flex items-center gap-1.5 hover:text-white underline underline-offset-2 transition-colors cursor-pointer text-[11px] shrink-0 font-semibold text-amber-300"
        >
          <Award className="w-3.5 h-3.5" />
          <span>View Synopsis & Authors</span>
        </button>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-linear-to-br from-emerald-600 to-teal-800 flex items-center justify-center shadow-md shadow-emerald-900/10 group-hover:scale-105 transition-transform">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-ayur text-2xl font-bold tracking-tight text-emerald-950">AyurWell</span>
                <span className="text-[10px] tracking-widest uppercase font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Ayur-Tech
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium tracking-tight -mt-0.5 hidden sm:block">
                Diet Planning & Nutrient Analysis System
              </p>
            </div>
          </div>

          {/* User Profile & Quick Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Active Dosha Pill */}
            <div 
              onClick={() => setActiveTab('quiz')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 cursor-pointer shadow-2xs hover:opacity-90 transition-opacity ${getDoshaBadgeColor(userProfile.dosha)}`}
              title="Click to reassess your Dosha constitution"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Prakriti: <strong>{userProfile.dosha}</strong></span>
            </div>

            {/* Profile Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold border border-stone-200 transition-colors"
            >
              <User className="w-4 h-4 text-emerald-700" />
              <span>{userProfile.name}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenProfile}
              className="p-2 rounded-lg bg-stone-100 text-stone-700"
            >
              <User className="w-4 h-4 text-emerald-700" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Secondary Horizontal Navigation Strip */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none border-t border-stone-100 pt-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-xs shadow-emerald-900/20 font-semibold'
                    : 'text-stone-600 hover:text-emerald-900 hover:bg-emerald-50/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-3 py-2 bg-emerald-50 rounded-lg flex items-center justify-between mb-2">
            <span className="text-xs text-emerald-800 font-medium">Your Constitution:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getDoshaBadgeColor(userProfile.dosha)}`}>
              {userProfile.dosha}
            </span>
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800 text-white font-semibold'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
