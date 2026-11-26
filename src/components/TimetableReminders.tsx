import React, { useState } from 'react';
import { Clock, Bell, BellRing, Droplets, CheckCircle2, Volume2, Sun, Moon, Coffee } from 'lucide-react';
import { DINACHARYA_TIMETABLE } from '../data/ayurvedaData';

interface TimetableRemindersProps {
  waterGoal: number;
  currentWater: number;
  onUpdateWater: (glasses: number) => void;
  remindersEnabled: boolean;
  onToggleReminders: () => void;
}

export const TimetableReminders: React.FC<TimetableRemindersProps> = ({
  waterGoal,
  currentWater,
  onUpdateWater,
  remindersEnabled,
  onToggleReminders
}) => {
  const [activeAlert, setActiveAlert] = useState<string | null>(null);

  // Synthesize a pleasant Ayurvedic bell chime using HTML5 Web Audio API
  const playAyurvedicChime = (slotTitle: string) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, audioCtx.currentTime); // 528Hz Solfeggio / healing frequency
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.8);

      setActiveAlert(`🔔 Reminder Chime: It's time for "${slotTitle}". Honor your Jatharagni!`);
      setTimeout(() => setActiveAlert(null), 5000);
    } catch (e) {
      console.log('Audio Context could not start', e);
      setActiveAlert(`🔔 Reminder: "${slotTitle}" notification!`);
      setTimeout(() => setActiveAlert(null), 5000);
    }
  };

  const waterPercentage = Math.min(100, Math.round((currentWater / waterGoal) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-semibold mb-2">
          <Clock className="w-3.5 h-3.5 text-teal-700" />
          <span>Dinacharya Chronobiology & Meal Reminders</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Daily Diet Timetable & Hydration Tracker
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Ayurveda teaches that *when* you eat is just as important as *what* you eat. Aligning your meals with solar biological rhythms optimizes metabolic digestion and prevents toxin buildup.
        </p>
      </div>

      {/* Floating Active Alert Banner */}
      {activeAlert && (
        <div className="mb-6 p-4 bg-emerald-900 text-white rounded-2xl shadow-xl border border-emerald-700 flex items-center justify-between animate-bounce">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-amber-300" />
            <span className="text-xs sm:text-sm font-bold">{activeAlert}</span>
          </div>
          <button 
            onClick={() => setActiveAlert(null)}
            className="text-emerald-200 hover:text-white text-xs font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Controls Grid: Reminders Toggle + Water Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
        {/* Reminders Toggle Box */}
        <div className="md:col-span-5 bg-white rounded-3xl p-6 border border-stone-200 shadow-md flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Dietary Reminders
              </span>
              <button
                onClick={onToggleReminders}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  remindersEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-400'
                }`}
                title="Toggle Reminders"
              >
                {remindersEnabled ? <BellRing className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
              </button>
            </div>
            <h3 className="font-serif-ayur text-xl font-bold text-stone-900">
              Timetable Alerts: {remindersEnabled ? 'Active' : 'Muted'}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Receive gentle 528Hz acoustic chimes and visual prompts for key Dinacharya transition hours (Ushanodaka warm water, Noon chief meal, and early light dinner).
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Test Chime Alert:</span>
            <button
              onClick={() => playAyurvedicChime('Chief Lunch Meal')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Test Chime</span>
            </button>
          </div>
        </div>

        {/* Ushanodaka Water Intake Tracker */}
        <div className="md:col-span-7 bg-white rounded-3xl p-6 border border-stone-200 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                  Ushanodaka (Warm Water) Tracker
                </span>
              </div>
              <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                {currentWater} / {waterGoal} Glasses ({currentWater * 250} ml)
              </span>
            </div>

            <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden my-3">
              <div 
                className="h-full bg-linear-to-r from-blue-400 to-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${waterPercentage}%` }}
              />
            </div>
            <p className="text-xs text-stone-600">
              <strong>Ayurvedic Tip:</strong> Sip warm water slowly between meals. Avoid chugging cold iced water with meals to keep your metabolic digestive fire burning brightly.
            </p>
          </div>

          {/* Quick Glass Add Buttons */}
          <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-stone-500">Log Intake:</span>
            <div className="flex items-center gap-2">
              <button
                disabled={currentWater === 0}
                onClick={() => onUpdateWater(Math.max(0, currentWater - 1))}
                className="px-3 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold disabled:opacity-30 cursor-pointer"
              >
                - 1 Glass
              </button>
              <button
                disabled={currentWater >= waterGoal + 4}
                onClick={() => onUpdateWater(currentWater + 1)}
                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                + 1 Glass (250ml)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 24-Hour Dinacharya Timetable Timeline */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-lg space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200">
          <div>
            <h3 className="font-serif-ayur text-2xl font-bold text-stone-900">
              The 24-Hour Dinacharya Master Schedule
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Structured according to ancient diurnal Dosha cycles (Vata, Pitta, and Kapha Kalas)
            </p>
          </div>
        </div>

        {/* Timeline Slots */}
        <div className="space-y-4">
          {DINACHARYA_TIMETABLE.map((slot, idx) => (
            <div
              key={idx}
              className="p-4.5 rounded-2xl border border-stone-200 bg-stone-50/60 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-1.5 md:w-56 shrink-0">
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {slot.time}
                </span>
                <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">
                  {slot.ayurvedicKala}
                </p>
              </div>

              <div className="flex-1 space-y-1">
                <h4 className="font-serif-ayur text-base font-bold text-stone-900">
                  {slot.title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  {slot.guideline}
                </p>
              </div>

              <button
                onClick={() => playAyurvedicChime(slot.title)}
                className="self-start md:self-center px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-stone-200 hover:border-emerald-300 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                title="Trigger chime reminder"
              >
                <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Chime</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
