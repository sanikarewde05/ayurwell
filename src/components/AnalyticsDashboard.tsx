import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  Calendar, 
  Download, 
  Printer, 
  CheckCircle2, 
  Activity, 
  Layers 
} from 'lucide-react';
import { Line, Doughnut, Radar, Bar } from 'react-chartjs-2';
import { DoshaType, UserProfile } from '../types';

interface AnalyticsDashboardProps {
  userProfile: UserProfile;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ userProfile }) => {
  // Chart 1: 30-Day Ayurvedic Nutrition Score Trend
  const lineData = {
    labels: ['Day 1', 'Day 5', 'Day 10', 'Day 15', 'Day 20', 'Day 25', 'Day 30'],
    datasets: [
      {
        label: 'Ayurvedic Nutrition Score',
        data: [62, 68, 74, 78, 85, 88, 92],
        borderColor: '#059669',
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#059669',
        pointRadius: 5,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1f2937',
        titleFont: { size: 12 },
        bodyFont: { size: 11 },
      },
    },
    scales: {
      y: {
        min: 40,
        max: 100,
        ticks: { stepSize: 10 },
      },
    },
  };

  // Chart 2: Tridosha Harmony Breakdown Doughnut
  const doughnutData = {
    labels: ['Vata', 'Pitta', 'Kapha'],
    datasets: [
      {
        data: [35, 40, 25],
        backgroundColor: ['#f59e0b', '#ef4444', '#10b981'],
        hoverBackgroundColor: ['#d97706', '#dc2626', '#059669'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' as const },
    },
    cutout: '70%',
  };

  // Chart 3: Seven Dhatu Nourishment Matrix (Radar)
  const radarData = {
    labels: ['Rasa (Plasma)', 'Rakta (Blood)', 'Mamsa (Muscle)', 'Meda (Fat)', 'Asthi (Bone)', 'Majja (Nerve)', 'Shukra (Vitality)'],
    datasets: [
      {
        label: 'Current Dhatu Integrity',
        data: [85, 90, 75, 70, 88, 82, 80],
        backgroundColor: 'rgba(13, 148, 136, 0.2)',
        borderColor: '#0d9488',
        pointBackgroundColor: '#0d9488',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#0d9488',
      },
    ],
  };

  const radarOptions = {
    responsive: true,
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { stepSize: 20 },
      },
    },
  };

  // Chart 4: Weekly Habit Compliance
  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Dinacharya Adherence (%)',
        data: [90, 85, 95, 80, 85, 100, 95],
        backgroundColor: '#047857',
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { min: 50, max: 100 },
    },
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-2">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-700" />
          <span>Clinical Progress & Metabolic Telemetry</span>
        </div>
        <h2 className="font-serif-ayur text-3xl sm:text-4xl font-bold text-stone-900">
          Monthly Health Analytics Dashboard
        </h2>
        <p className="text-sm text-stone-600 mt-2">
          Visual tracking of your monthly Ayurvedic nutrition score, Tridosha equilibrium, seven Dhatus nourishment matrix, and Dinacharya lifestyle adherence.
        </p>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Current Ahara Score</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-serif-ayur text-3xl font-extrabold text-emerald-800">92</span>
            <span className="text-xs text-emerald-600 font-bold">+14% this mo.</span>
          </div>
          <span className="text-[10px] text-stone-500 block mt-1">Superior Sattvic Tier</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Dominant Prakriti</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-serif-ayur text-2xl font-extrabold text-stone-900">{userProfile.dosha}</span>
          </div>
          <span className="text-[10px] text-stone-500 block mt-1">Stable in equilibrium</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Avg. Meal Compliance</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-serif-ayur text-3xl font-extrabold text-teal-800">89%</span>
            <span className="text-xs text-teal-600 font-bold">Excellent</span>
          </div>
          <span className="text-[10px] text-stone-500 block mt-1">Regular meal timings</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">Hydration Target</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-serif-ayur text-3xl font-extrabold text-blue-800">{userProfile.waterCurrentGlasses}</span>
            <span className="text-xs text-stone-500 font-medium">/ {userProfile.waterGoalGlasses} glasses</span>
          </div>
          <span className="text-[10px] text-stone-500 block mt-1">Warm water infusions</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        {/* Chart 1: 30-Day Nutrition Score Trend */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Longitudinal Progress
              </span>
              <h3 className="font-serif-ayur text-xl font-bold text-stone-900 mt-1">
                30-Day Ayurvedic Nutrition Score Trend
              </h3>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
              +30 pts improvement
            </span>
          </div>
          <div className="h-64 sm:h-72">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        {/* Chart 2: Tridosha Ratio Doughnut */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Tridosha Balance
            </span>
            <h3 className="font-serif-ayur text-xl font-bold text-stone-900 mt-1">
              Dosha Proportions
            </h3>
            <p className="text-xs text-stone-500">
              Distribution based on your active quiz and recent meal logs
            </p>
          </div>
          <div className="h-56 flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>

        {/* Chart 3: Dhatu Integrity Radar */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
              Sapta Dhatu Matrix
            </span>
            <h3 className="font-serif-ayur text-xl font-bold text-stone-900 mt-1">
              Seven Bodily Tissues Nourishment
            </h3>
            <p className="text-xs text-stone-500">
              Evaluates plasma, blood, muscle, bone, marrow, and reproductive vitality
            </p>
          </div>
          <div className="h-64 flex items-center justify-center">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>

        {/* Chart 4: Weekly Habit Compliance Bar */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-stone-700 bg-stone-100 px-2.5 py-0.5 rounded-full border border-stone-200">
              Habit Consistency
            </span>
            <h3 className="font-serif-ayur text-xl font-bold text-stone-900 mt-1">
              Weekly Dinacharya Adherence
            </h3>
            <p className="text-xs text-stone-500">
              Timely breakfast, lunch, and early dinner compliance
            </p>
          </div>
          <div className="h-64">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Clinical Report Export Section */}
      <div className="bg-linear-to-r from-emerald-900 via-teal-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Ayurvedic Clinical Consultation Report</span>
          </div>
          <h3 className="font-serif-ayur text-2xl font-bold">
            Download or Print Your Monthly Health Summary
          </h3>
          <p className="text-xs text-emerald-200 leading-relaxed">
            Generate a standardized clinical health dossier formatted with your Dosha profile, micronutrient predictions, active disease meal plans, and compliance telemetry.
          </p>
        </div>

        <button
          onClick={handlePrintReport}
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>Print Clinical Report</span>
        </button>
      </div>
    </div>
  );
};
