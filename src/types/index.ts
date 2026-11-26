export type DoshaType = 'Vata' | 'Pitta' | 'Kapha' | 'Vata-Pitta' | 'Pitta-Kapha' | 'Vata-Kapha' | 'Tridoshic';

export interface DoshaProfile {
  primary: DoshaType;
  vataScore: number;
  pittaScore: number;
  kaphaScore: number;
  dominantTraits: string[];
  recommendations: string[];
  favoredTastes: string[];
  avoidTastes: string[];
  elementSummary: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  category: string;
  options: {
    text: string;
    dosha: 'Vata' | 'Pitta' | 'Kapha';
    description: string;
  }[];
}

export interface DiseasePlan {
  id: string;
  name: string;
  ayurvedicTerm: string;
  category: 'Women\'s Health' | 'Metabolic & Digestive' | 'Cardiovascular & Vitality';
  isWomensHealth: boolean;
  description: string;
  doshaImbalance: string;
  dhatuAffected: string;
  keyGoals: string[];
  dietaryGuidelines: {
    favor: string[];
    avoid: string[];
    lifestyleTips: string[];
  };
  specialTherapy?: string; // e.g. Seed Cycling for PCOS, Garbhini Paricharya for Pregnancy
  mealPlan: {
    earlyMorning: string;
    breakfast: string;
    midMorning: string;
    lunch: string;
    eveningSnack: string;
    dinner: string;
    bedtime: string;
  };
  recommendedHerbs: {
    name: string;
    role: string;
  }[];
}

export interface SeasonInfo {
  id: string;
  sanskritName: string;
  englishName: string;
  months: string;
  indianCalendarMonths: string;
  doshaState: {
    sanchaya: string; // accumulation
    prakopa: string;  // aggravation
    prashama: string; // pacification
  };
  dominantTastes: string;
  description: string;
  recommendedFoods: string[];
  foodsToAvoid: string[];
  lifestyleGuidelines: string[];
  immunityLevel: 'High' | 'Medium' | 'Low';
}

export interface Recipe {
  id: string;
  title: string;
  sanskritName?: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Beverages & Teas' | 'Snacks & Soups';
  doshaSuitability: ('Vata' | 'Pitta' | 'Kapha')[];
  prepTime: string;
  cookTime: string;
  servings: number;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
  keyMicronutrients: string[];
  shadRasa: string[]; // Six tastes present
  benefits: string[];
  ingredients: string[];
  instructions: string[];
  ayurvedicNote: string;
}

export interface IncompatiblePair {
  foodA: string;
  foodB: string;
  severity: 'Severe' | 'Moderate' | 'Mild';
  viruddhaType: string; // e.g., Samyoga Viruddha (combination), Sanskara (processing), Kala (time)
  reason: string;
  healthEffect: string;
  ayurvedicRemedy: string;
}

export interface NutrientDeficiency {
  id: string;
  symptom: string;
  suspectedNutrient: string;
  ayurvedicDhatu: string;
  dhatuExplanation: string;
  modernClinicalImpact: string;
  richFoods: string[];
  herbalRemedies: string[];
  absorptionBoosterTip: string;
}

export interface BudgetTierPlan {
  tierId: 'low' | 'moderate' | 'premium';
  title: string;
  budgetRange: string;
  targetAudience: string;
  philosophy: string;
  keyAffordableSuperfoods: string[];
  dailyMeals: {
    breakfast: string;
    lunch: string;
    snack: string;
    dinner: string;
    bedtime?: string;
  };
  weeklyGroceryEstimate: string;
  costSavingTips: string[];
}

export interface TimetableSlot {
  time: string;
  ayurvedicKala: string; // e.g., Kapha Kala, Pitta Kala, Vata Kala
  activity: string;
  title: string;
  guideline: string;
  category: 'wake' | 'drink' | 'breakfast' | 'lunch' | 'snack' | 'dinner' | 'sleep';
}

export interface UserProfile {
  name: string;
  age: number;
  gender: 'Female' | 'Male' | 'Other';
  dosha: DoshaType;
  selectedConditions: string[];
  dailyBudget: 'low' | 'moderate' | 'premium';
  waterGoalGlasses: number;
  waterCurrentGlasses: number;
  remindersEnabled: boolean;
}
