import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DoshaQuiz } from './components/DoshaQuiz';
import { DiseasePlanner } from './components/DiseasePlanner';
import { CompatibilityChecker } from './components/CompatibilityChecker';
import { NutritionScoreCalc } from './components/NutritionScoreCalc';
import { NutrientPredictor } from './components/NutrientPredictor';
import { SeasonalPlanner } from './components/SeasonalPlanner';
import { BreakfastPlanner } from './components/BreakfastPlanner';
import { BudgetPlanner } from './components/BudgetPlanner';
import { RecipeHub } from './components/RecipeHub';
import { TimetableReminders } from './components/TimetableReminders';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { DailyTips } from './components/DailyTips';
import { SynopsisModal } from './components/SynopsisModal';
import { ProfileModal } from './components/ProfileModal';
import { Footer } from './components/Footer';

import { SEASONS_DATA } from './data/ayurvedaData';
import { DoshaProfile, UserProfile } from './types';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [isSynopsisOpen, setIsSynopsisOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  // User Profile state stored in localStorage or default
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ayurwell_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return {
      name: 'Sanika Rewde',
      age: 21,
      gender: 'Female',
      dosha: 'Vata-Pitta',
      selectedConditions: ['pcos', 'anemia'],
      dailyBudget: 'low',
      waterGoalGlasses: 8,
      waterCurrentGlasses: 5,
      remindersEnabled: true,
    };
  });

  const handleUpdateProfile = (updated: UserProfile) => {
    setUserProfile(updated);
    localStorage.setItem('ayurwell_profile', JSON.stringify(updated));
  };

  const handleDoshaProfileUpdated = (profile: DoshaProfile) => {
    const updated = { ...userProfile, dosha: profile.primary };
    setUserProfile(updated);
    localStorage.setItem('ayurwell_profile', JSON.stringify(updated));
  };

  const currentSeason = SEASONS_DATA[5]; // Hemanta / Early Winter

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-800">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenSynopsis={() => setIsSynopsisOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'hero' && (
          <>
            <Hero
              onStartQuiz={() => setActiveTab('quiz')}
              onExploreDisease={() => setActiveTab('disease')}
              onOpenViruddha={() => setActiveTab('viruddha')}
              onOpenCalc={() => setActiveTab('calculator')}
              onOpenSeasonal={() => setActiveTab('seasonal')}
              currentDosha={userProfile.dosha}
              currentSeason={currentSeason}
            />
            {/* Embedded Teasers */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
              <DailyTips />
            </div>
          </>
        )}

        {activeTab === 'quiz' && (
          <DoshaQuiz onProfileUpdated={handleDoshaProfileUpdated} />
        )}

        {activeTab === 'disease' && (
          <DiseasePlanner />
        )}

        {activeTab === 'viruddha' && (
          <CompatibilityChecker />
        )}

        {activeTab === 'calculator' && (
          <NutritionScoreCalc />
        )}

        {activeTab === 'deficiency' && (
          <NutrientPredictor />
        )}

        {activeTab === 'seasonal' && (
          <SeasonalPlanner />
        )}

        {activeTab === 'breakfast' && (
          <BreakfastPlanner currentDosha={userProfile.dosha} />
        )}

        {activeTab === 'budget' && (
          <BudgetPlanner />
        )}

        {activeTab === 'recipes' && (
          <RecipeHub />
        )}

        {activeTab === 'timetable' && (
          <TimetableReminders
            waterGoal={userProfile.waterGoalGlasses}
            currentWater={userProfile.waterCurrentGlasses}
            onUpdateWater={(g) => handleUpdateProfile({ ...userProfile, waterCurrentGlasses: g })}
            remindersEnabled={userProfile.remindersEnabled}
            onToggleReminders={() => handleUpdateProfile({ ...userProfile, remindersEnabled: !userProfile.remindersEnabled })}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard userProfile={userProfile} />
        )}
      </main>

      {/* Global Modals */}
      <SynopsisModal
        isOpen={isSynopsisOpen}
        onClose={() => setIsSynopsisOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={userProfile}
        onSaveProfile={handleUpdateProfile}
      />

      {/* Footer */}
      <Footer
        onOpenSynopsis={() => setIsSynopsisOpen(true)}
        setActiveTab={setActiveTab}
      />
    </div>
  );
};

export default App;
