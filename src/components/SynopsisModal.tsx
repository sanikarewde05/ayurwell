import React from 'react';
import { X, Award, GraduationCap, CheckCircle2, UserCheck, Layers, ExternalLink } from 'lucide-react';
import { SYNOPSIS_DETAILS } from '../data/ayurvedaData';

interface SynopsisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SynopsisModal: React.FC<SynopsisModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
        {/* Header */}
        <div className="relative bg-linear-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white p-6 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-widest mb-1.5">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Project Synopsis Record</span>
          </div>
          
          <h2 className="font-serif-ayur text-2xl font-bold tracking-tight">
            {SYNOPSIS_DETAILS.title}
          </h2>
          <p className="text-emerald-200 text-xs mt-1">
            {SYNOPSIS_DETAILS.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-stone-700 text-sm">
          {/* Institutional Credentials */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4.5 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-base">
              <Award className="w-5 h-5 text-amber-600" />
              <span>{SYNOPSIS_DETAILS.college}</span>
            </div>
            <p className="text-xs text-amber-800/90 leading-relaxed">
              {SYNOPSIS_DETAILS.accreditation}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-amber-900">
              <span className="bg-amber-200/60 px-2.5 py-1 rounded-md">
                Course: {SYNOPSIS_DETAILS.degree}
              </span>
              <span className="bg-amber-200/60 px-2.5 py-1 rounded-md">
                Academic Year: {SYNOPSIS_DETAILS.academicYear}
              </span>
            </div>
          </div>

          {/* Student Authors and Project Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/60">
              <div className="flex items-center gap-2 font-bold text-stone-900 mb-3 text-xs uppercase tracking-wider">
                <UserCheck className="w-4 h-4 text-emerald-700" />
                <span>Submitted By (Project Team)</span>
              </div>
              <ul className="space-y-2">
                {SYNOPSIS_DETAILS.students.map((student, idx) => (
                  <li key={idx} className="flex justify-between items-center text-xs pb-1 border-b border-stone-200/60 last:border-0">
                    <span className="font-semibold text-stone-800">{student.name}</span>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-medium">
                      Roll #{student.rollNo}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-stone-200 rounded-2xl p-4 bg-stone-50/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-bold text-stone-900 mb-2 text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4 text-teal-700" />
                  <span>Project Guide & Mentor</span>
                </div>
                <p className="text-base font-bold text-stone-900">
                  {SYNOPSIS_DETAILS.guide}
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  Department of Information Technology, Thakur College of Science & Commerce
                </p>
              </div>
              <div className="mt-3 text-[11px] bg-teal-50 text-teal-900 p-2.5 rounded-xl border border-teal-200">
                ⭐ Certified compliant with Bachelor of Science (Information Technology) Capstone Project guidelines.
              </div>
            </div>
          </div>

          {/* Synopsis Core Modules Checklist */}
          <div>
            <div className="flex items-center gap-2 font-bold text-stone-900 mb-3 text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>Implemented Core Modules (100% Coverage)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 bg-stone-50 rounded-2xl border border-stone-200">
              {SYNOPSIS_DETAILS.modules.map((mod, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-stone-700 bg-white p-2 rounded-xl border border-stone-200/70 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-medium">{mod}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Footer */}
          <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
            <span className="text-xs text-stone-500">
              University of Mumbai • Permanent Autonomous Affiliation
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Close Record
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
