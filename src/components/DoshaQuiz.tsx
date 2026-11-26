import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, ArrowLeft, Flame, Wind, Mountain, Compass, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/ayurvedaData';
import { calculateDoshaProfile } from '../utils/scoring';
import { DoshaProfile } from '../types';

interface DoshaQuizProps {
  onProfileUpdated: (profile: DoshaProfile) => void;
  initialProfile?: DoshaProfile;
}

export const DoshaQuiz: React.FC<DoshaQuizProps> = ({ onProfileUpdated, initialProfile }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, 'Vata' | 'Pitta' | 'Kapha'>>({});
  const [completedProfile, setCompletedProfile] = useState<DoshaProfile | null>(initialProfile || null);

  const currentQ = QUIZ_QUESTIONS[currentStep];
  const progressPercent = Math.round(((Object.keys(selectedAnswers).length) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (dosha: 'Vata' | 'Pitta' | 'Kapha') => {
    const updated = { ...selectedAnswers, [currentQ.id]: dosha };
    setSelectedAnswers(updated);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed quiz!
      const answersArray = Object.values(updated);
      const result = calculateDoshaProfile(answersArray);
      setCompletedProfile(result);
      onProfileUpdated(result);

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentStep(0);
    setCompletedProfile(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2">
          <Compass className="w-3.5 h-3.5 text-emerald-700" />
          <span>Classical Prakriti Pariksha (10 Parameters)</span>
        </div>
        <h2 className="font-serif-ayur text-3xl font-bold text-stone-900">
          Discover Your Ayurvedic Constitution
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          According to Charaka Samhita, understanding your natural Dosha balance is the foundational cornerstone of all personalized nutrition and disease prevention.
        </p>
      </div>

      {!completedProfile ? (
        /* Active Quiz Stepper */
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-stone-200">
          {/* Progress Bar & Counter */}
          <div className="flex items-center justify-between text-xs font-semibold text-stone-500 mb-2">
            <span>Question {currentStep + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>{progressPercent}% Completed</span>
          </div>
          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-8">
            <div 
              className="h-full bg-linear-to-r from-emerald-600 to-teal-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                {currentQ.category}
              </span>
              <h3 className="text-xl font-bold text-stone-900 pt-2">
                {currentQ.question}
              </h3>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3.5">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQ.id] === option.dosha;
                const getDoshaIcon = () => {
                  if (option.dosha === 'Vata') return <Wind className="w-4 h-4 text-amber-600" />;
                  if (option.dosha === 'Pitta') return <Flame className="w-4 h-4 text-rose-600" />;
                  return <Mountain className="w-4 h-4 text-emerald-600" />;
                };

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.dosha)}
                    className={`w-full text-left p-4.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 group ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                        : 'border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-stone-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-white shadow-2xs">
                      {getDoshaIcon()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-stone-900">
                          {option.text}
                        </p>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-stone-100 text-stone-600 ml-2 shrink-0">
                          {option.dosha}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation back */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <button
                disabled={currentStep === 0}
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-stone-400">
                Select one choice to proceed
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Assessment Results Card */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-stone-200">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
                  Analysis Complete
                </span>
                <h3 className="font-serif-ayur text-3xl font-extrabold text-stone-900 mt-2">
                  Dominant Prakriti: {completedProfile.primary}
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  {completedProfile.elementSummary}
                </p>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment</span>
              </button>
            </div>

            {/* Dosha Breakdown Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              {/* Vata */}
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                    <Wind className="w-4 h-4 text-amber-600" />
                    <span>Vata (Air & Space)</span>
                  </div>
                  <span className="text-sm font-extrabold text-amber-900">{completedProfile.vataScore}%</span>
                </div>
                <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${completedProfile.vataScore}%` }} />
                </div>
                <p className="text-[11px] text-amber-800/80 mt-2">Governs movement, breath, and nervous transmission.</p>
              </div>

              {/* Pitta */}
              <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-rose-900 text-sm">
                    <Flame className="w-4 h-4 text-rose-600" />
                    <span>Pitta (Fire & Water)</span>
                  </div>
                  <span className="text-sm font-extrabold text-rose-900">{completedProfile.pittaScore}%</span>
                </div>
                <div className="w-full h-2 bg-rose-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${completedProfile.pittaScore}%` }} />
                </div>
                <p className="text-[11px] text-rose-800/80 mt-2">Governs digestion, metabolism, and body temperature.</p>
              </div>

              {/* Kapha */}
              <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
                    <Mountain className="w-4 h-4 text-emerald-600" />
                    <span>Kapha (Earth & Water)</span>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-900">{completedProfile.kaphaScore}%</span>
                </div>
                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${completedProfile.kaphaScore}%` }} />
                </div>
                <p className="text-[11px] text-emerald-800/80 mt-2">Governs structure, lubrication, and immune resilience.</p>
              </div>
            </div>

            {/* Core Recommendations & Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              {/* Tastes to favor vs avoid */}
              <div className="border border-stone-200 rounded-2xl p-4.5 bg-stone-50/60 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Ayurvedic Taste (Rasa) Recommendations
                </h4>
                
                <div className="space-y-2">
                  <div>
                    <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Favored Tastes:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {completedProfile.favoredTastes.map((taste, idx) => (
                        <span key={idx} className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-md font-medium">
                          {taste}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs font-semibold text-rose-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-600" />
                      <span>Tastes to Minimize:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {completedProfile.avoidTastes.map((taste, idx) => (
                        <span key={idx} className="bg-rose-100 text-rose-800 text-xs px-2.5 py-0.5 rounded-md font-medium">
                          {taste}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical Lifestyle Guidelines */}
              <div className="border border-stone-200 rounded-2xl p-4.5 bg-stone-50/60 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Daily Dinacharya Recommendations
                </h4>
                <ul className="space-y-2">
                  {completedProfile.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
