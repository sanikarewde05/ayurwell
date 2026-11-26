import React, { useState } from 'react';
import { X, User, Sparkles, Check, Save, Bell, DollarSign, Droplets } from 'lucide-react';
import { UserProfile, DoshaType } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile
}) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  if (!isOpen) return null;

  const doshaOptions: DoshaType[] = ['Vata', 'Pitta', 'Kapha', 'Vata-Pitta', 'Pitta-Kapha', 'Vata-Kapha', 'Tridoshic'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-emerald-800 to-teal-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <User className="w-4 h-4" />
            <span>User Health Profile & Preferences</span>
          </div>
          <h3 className="font-serif-ayur text-2xl font-bold">Personalize AyurWell</h3>
          <p className="text-xs text-emerald-100 mt-1">
            Customize your health parameters, daily water goal, and budget tier.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm text-stone-700">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-emerald-600 text-sm font-medium"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                Age
              </label>
              <input
                type="number"
                min="10"
                max="120"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-emerald-600 text-sm font-medium"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-emerald-600 text-sm font-medium"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                Primary Dosha (Prakriti)
              </label>
              <select
                value={formData.dosha}
                onChange={(e) => setFormData({ ...formData, dosha: e.target.value as DoshaType })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-emerald-600 text-sm font-medium"
              >
                {doshaOptions.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Budget tier */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
              Preferred Daily Meal Budget
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'low', label: 'Affordable', desc: '₹80–₹120/day' },
                { id: 'moderate', label: 'Balanced', desc: '₹150–₹250/day' },
                { id: 'premium', label: 'Rasayana', desc: '₹350+/day' }
              ].map((tier) => (
                <button
                  type="button"
                  key={tier.id}
                  onClick={() => setFormData({ ...formData, dailyBudget: tier.id as any })}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    formData.dailyBudget === tier.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <p className="text-xs font-bold">{tier.label}</p>
                  <p className="text-[10px] text-stone-500">{tier.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Daily Water Target */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-blue-600" />
                <span>Daily Water Goal (Glasses / Day)</span>
              </label>
              <span className="text-xs font-bold text-blue-800">{formData.waterGoalGlasses} Glasses (~{formData.waterGoalGlasses * 250} ml)</span>
            </div>
            <input
              type="range"
              min="5"
              max="14"
              value={formData.waterGoalGlasses}
              onChange={(e) => setFormData({ ...formData, waterGoalGlasses: Number(e.target.value) })}
              className="w-full accent-blue-600"
            />
          </div>

          {/* Dinacharya Reminders toggle */}
          <div className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-700" />
              <div>
                <p className="text-xs font-bold text-stone-800">Dietary & Dinacharya Reminders</p>
                <p className="text-[11px] text-stone-500">Audio chime and banner reminders for meals</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={formData.remindersEnabled}
              onChange={(e) => setFormData({ ...formData, remindersEnabled: e.target.checked })}
              className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-stone-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
