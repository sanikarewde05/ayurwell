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
    { id: 'viruddha', label: 'Viruddha Ahara', icon: ShieldAlert },
    { id: 'calculator', label: 'Nutrition Score', icon: Calculator },
    { id: 'deficiency', label: 'Deficiency Predictor', icon: HelpCircle },
    { id: 'seasonal', label: 'Ritucharya (Seasons)', icon: Calendar },
    { id: 'breakfast', label: 'Breakfasts', icon: Coffee },
    { id: 'budget', label: 'Budget Meals', icon: Wallet },
    { id: 'recipes', label: 'Recipes', icon: BookOpen },
    { id: 'timetable', label: 'Timetable & Alerts', icon: Clock },
    { id: 'analytics', label: 'Health Analytics', icon: BarChart3 },
  ];

  const getDoshaBadge = (dosha: DoshaType) => {
    switch (dosha) {
      case 'Vata':
      case 'Vata-Pitta':
        return 'bg-amber-500/15 text-amber-900 border-amber-600/40';
      case 'Pitta':
      case 'Pitta-Kapha':
        return 'bg-rose-500/15 text-rose-900 border-rose-600/40';
      case 'Kapha':
      case 'Vata-Kapha':
        return 'bg-emerald-500/15 text-emerald-950 border-emerald-600/40';
      default:
        return 'bg-amber-600/20 text-amber-950 border-amber-500/40';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A2216]/95 backdrop-blur-md border-b border-[#C5A059]/30 shadow-xl">
      {/* Top Academic Ribbon with Golden Filigree & Sanskrit Motto */}
      <div className="bg-linear-to-r from-[#07190F] via-[#103522] to-[#07190F] text-[#F3E5AB] px-4 py-1.5 text-xs font-medium border-b border-[#C5A059]/20 flex items-center justify-between">
        <div className="flex items-center gap-3 max-w-4xl truncate">
          <span className="font-serif-classical text-[11px] font-bold text-[#D4AF37] tracking-wider hidden sm:inline">
            ॥ आयुर्वेदः महाभैषज्यम् ॥
          </span>
          <span className="bg-[#B8892E]/25 text-[#F3E5AB] border border-[#C5A059]/40 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-wider uppercase">
            ACADEMIC CAPSTONE
          </span>
          <span className="text-[#E2D8C3] text-[11px] hidden md:inline">
            Thakur College of Science & Commerce (Autonomous) • B.Sc. IT (2026–2027)
          </span>
        </div>
        <button
          onClick={onOpenSynopsis}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-[11px] shrink-0 font-bold text-[#E5C583] hover:underline underline-offset-2"
        >
          <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>View Synopsis & Authors</span>
        </button>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => setActiveTab('hero')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-[#B8892E] via-[#D6A848] to-[#9E7220] p-0.5 shadow-lg shadow-amber-950/40 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#0B2518] rounded-[14px] flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-[#E5C583]" />
                </div>
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-royal text-2xl sm:text-3xl font-extrabold tracking-wider text-gold-light">
                  AyurWell
                </span>
                <span className="text-[10px] tracking-widest uppercase font-bold px-2 py-0.5 rounded-full bg-[#B8892E]/20 text-[#E5C583] border border-[#C5A059]/40 shadow-xs">
                  Vedic AI
                </span>
              </div>
              <p className="text-[11px] text-[#C5A059]/90 font-medium tracking-wide font-marcellus -mt-0.5 hidden sm:block">
                Ayurvedic Diet Planning & Nutrient Analysis System
              </p>
            </div>
          </div>

          {/* Quick Prakriti Badge & User Profile */}
          <div className="hidden lg:flex items-center gap-3">
            <div 
              onClick={() => setActiveTab('quiz')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border flex items-center gap-2 cursor-pointer shadow-md transition-all hover:scale-105 bg-stone-900/60 text-[#F3E5AB] border-[#C5A059]/40`}
              title="Click to assess or recalibrate your Prakriti"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Prakriti: <strong className="text-white">{userProfile.dosha}</strong></span>
            </div>

            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#143F2A] hover:bg-[#1C5338] text-[#F3E5AB] text-xs font-bold border border-[#C5A059]/40 shadow-xs transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-[#E5C583]" />
              <span>{userProfile.name}</span>
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenProfile}
              className="p-2 rounded-xl bg-[#143F2A] text-[#F3E5AB] border border-[#C5A059]/30"
            >
              <User className="w-4 h-4 text-[#E5C583]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#143F2A] text-[#F3E5AB] border border-[#C5A059]/30"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Secondary Horizontal Navigation Strip */}
        <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-1 border-t border-[#C5A059]/15">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-linear-to-r from-[#B8892E] to-[#9E7220] text-[#0A2216] shadow-md shadow-amber-950/30'
                    : 'text-[#D8CDBC] hover:text-[#F3E5AB] hover:bg-[#143F2A]/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0A2216]' : 'text-[#C5A059]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07190F] border-b border-[#C5A059]/40 px-4 pt-3 pb-6 space-y-1 shadow-2xl max-h-[80vh] overflow-y-auto">
          <div className="px-3 py-2 bg-[#103522] rounded-xl flex items-center justify-between mb-3 border border-[#C5A059]/30">
            <span className="text-xs text-[#E2D8C3] font-medium">Your Prakriti:</span>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#B8892E] text-stone-950">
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
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#B8892E] text-stone-950'
                    : 'text-[#E2D8C3] hover:bg-[#103522] hover:text-[#F3E5AB]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-stone-950' : 'text-[#C5A059]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
