import React, { useState } from 'react';
import { Sparkles, CheckCircle2, RotateCcw, ArrowRight, ArrowLeft, Flame, Wind, Mountain, Compass, Award } from 'lucide-react';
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
      const answersArray = Object.values(updated);
      const result = calculateDoshaProfile(answersArray);
      setCompletedProfile(result);
      onProfileUpdated(result);

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          colors: ['#D4AF37', '#103522', '#C5A059', '#F3E5AB'],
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
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Sanskrit Header Banner */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#103522] border border-[#C5A059]/40 text-[#F3E5AB] text-xs font-bold shadow-md">
          <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-serif-classical">॥ प्रकृति परीक्षा ॥</span>
          <span className="text-white/40">•</span>
          <span>10-Point Clinical Constitutional Pariksha</span>
        </div>
        <h2 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#0D2619]">
          Discover Your Ayurvedic Prakriti
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4F44] font-marcellus leading-relaxed">
          In Ayurveda, your Prakriti is your unalterable genetic blueprint formed at conception. Uncovering your dominant Dosha reveals the exact foods, spices, and timings your body needs to thrive.
        </p>
      </div>

      {!completedProfile ? (
        /* Active Quiz Card */
        <div className="ayur-card p-6 sm:p-10 border-[#C5A059]/50 shadow-2xl relative overflow-hidden bg-white">
          <div className="flex items-center justify-between text-xs font-bold text-[#8A641B] mb-2 font-marcellus">
            <span>PARAMETER {currentStep + 1} OF {QUIZ_QUESTIONS.length}</span>
            <span className="bg-[#FAF0D7] border border-[#C5A059]/40 px-3 py-0.5 rounded-full">{progressPercent}% COMPLETED</span>
          </div>
          
          {/* Progress Bar with Gold Fill */}
          <div className="w-full h-2.5 bg-[#FAF0D7] rounded-full overflow-hidden mb-8 border border-[#C5A059]/30">
            <div 
              className="h-full bg-linear-to-r from-[#B8892E] via-[#D6A848] to-[#9E7220] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-[#103522] bg-[#E3EFE8] px-3 py-1 rounded-md border border-[#103522]/30">
                {currentQ.category}
              </span>
              <h3 className="font-serif-royal text-xl sm:text-2xl font-bold text-[#0D2619] pt-1">
                {currentQ.question}
              </h3>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-4">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQ.id] === option.dosha;
                const getDoshaIcon = () => {
                  if (option.dosha === 'Vata') return <Wind className="w-5 h-5 text-amber-700" />;
                  if (option.dosha === 'Pitta') return <Flame className="w-5 h-5 text-rose-700" />;
                  return <Mountain className="w-5 h-5 text-emerald-800" />;
                };

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.dosha)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 group ${
                      isSelected
                        ? 'border-[#B8892E] bg-[#FAF5E8] shadow-md ring-2 ring-[#C5A059]/40'
                        : 'border-[#C5A059]/30 bg-[#FDFBF7] hover:border-[#B8892E] hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#C5A059]/30 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                      {getDoshaIcon()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#1F1812] group-hover:text-[#103522] transition-colors">
                          {option.text}
                        </p>
                        <span className={`text-[10px] font-black px-2.5 py-0.5 rounded uppercase tracking-wider ml-2 shrink-0 border ${
                          option.dosha === 'Vata' ? 'bg-amber-100 text-amber-900 border-amber-300' :
                          option.dosha === 'Pitta' ? 'bg-rose-100 text-rose-900 border-rose-300' :
                          'bg-emerald-100 text-emerald-950 border-emerald-300'
                        }`}>
                          {option.dosha}
                        </span>
                      </div>
                      <p className="text-xs text-[#6E5F52] mt-1 font-marcellus">
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stepper Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-[#C5A059]/20">
              <button
                disabled={currentStep === 0}
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#6E5F52] hover:text-[#0D2619] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer uppercase tracking-wider"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Parameter</span>
              </button>
              <span className="text-xs font-serif-classical text-[#A77A23]">
                Select your choice to advance
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Results Card */
        <div className="ayur-card p-6 sm:p-10 border-[#C5A059]/60 shadow-2xl bg-white space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C5A059]/30">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#0D2619] bg-linear-to-r from-[#D6A848] to-[#FAF0D7] px-3.5 py-1 rounded-full border border-[#C5A059]">
                Prakriti Identified
              </span>
              <h3 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#0D2619] mt-2">
                Dominant Dosha: <span className="text-gold-gradient">{completedProfile.primary}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4F44] font-marcellus mt-1">
                {completedProfile.elementSummary}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#103522] bg-[#FAF0D7] hover:bg-[#F3E5AB] border border-[#C5A059]/50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Assessment</span>
            </button>
          </div>

          {/* Three Royal Meters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Vata */}
            <div className="bg-[#FAF5E8] p-5 rounded-2xl border border-amber-300/80 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 font-bold text-amber-950 text-sm">
                  <Wind className="w-4 h-4 text-amber-700" />
                  <span>Vata (Air & Space)</span>
                </div>
                <span className="text-sm font-black text-amber-950">{completedProfile.vataScore}%</span>
              </div>
              <div className="w-full h-2 bg-amber-200/60 rounded-full overflow-hidden">
                <div className="h-full bg-amber-600 rounded-full" style={{ width: `${completedProfile.vataScore}%` }} />
              </div>
              <p className="text-[11px] text-amber-900/80 mt-2 font-marcellus">Governs sensory impulses, respiration, and nervous transmission.</p>
            </div>

            {/* Pitta */}
            <div className="bg-[#FDF2F0] p-5 rounded-2xl border border-rose-300/80 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 font-bold text-rose-950 text-sm">
                  <Flame className="w-4 h-4 text-rose-700" />
                  <span>Pitta (Fire & Water)</span>
                </div>
                <span className="text-sm font-black text-rose-950">{completedProfile.pittaScore}%</span>
              </div>
              <div className="w-full h-2 bg-rose-200/60 rounded-full overflow-hidden">
                <div className="h-full bg-rose-600 rounded-full" style={{ width: `${completedProfile.pittaScore}%` }} />
              </div>
              <p className="text-[11px] text-rose-900/80 mt-2 font-marcellus">Governs digestive enzymatic fire, vision, and metabolic transformation.</p>
            </div>

            {/* Kapha */}
            <div className="bg-[#F0F7F3] p-5 rounded-2xl border border-emerald-300/80 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 font-bold text-emerald-950 text-sm">
                  <Mountain className="w-4 h-4 text-emerald-800" />
                  <span>Kapha (Earth & Water)</span>
                </div>
                <span className="text-sm font-black text-emerald-950">{completedProfile.kaphaScore}%</span>
              </div>
              <div className="w-full h-2 bg-emerald-200/60 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${completedProfile.kaphaScore}%` }} />
              </div>
              <p className="text-[11px] text-emerald-900/80 mt-2 font-marcellus">Governs skeletal stability, joint lubrication, and cellular immunity.</p>
            </div>
          </div>

          {/* Deep Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tastes */}
            <div className="border border-[#C5A059]/40 rounded-2xl p-5 bg-[#FAF8F5] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D2619] font-serif-classical flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Shad Rasa (Taste) Guidelines</span>
              </h4>
              
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Beneficial Tastes to Favor:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {completedProfile.favoredTastes.map((taste, idx) => (
                      <span key={idx} className="bg-emerald-100 text-emerald-950 text-xs px-3 py-1 rounded-lg font-bold border border-emerald-300">
                        {taste}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-700" />
                    <span>Contraindicated Tastes to Minimize:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {completedProfile.avoidTastes.map((taste, idx) => (
                      <span key={idx} className="bg-rose-100 text-rose-950 text-xs px-3 py-1 rounded-lg font-bold border border-rose-300">
                        {taste}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Dinacharya Habits */}
            <div className="border border-[#C5A059]/40 rounded-2xl p-5 bg-[#FAF8F5] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D2619] font-serif-classical flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>Prescribed Daily Dinacharya Routine</span>
              </h4>
              <ul className="space-y-2">
                {completedProfile.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#3E342B] font-medium leading-relaxed">
                    <span className="text-[#B8892E] font-black text-sm">✦</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
