import { DoshaProfile, DoshaType } from '../types';

export function calculateDoshaProfile(selectedDoshas: ('Vata' | 'Pitta' | 'Kapha')[]): DoshaProfile {
  let vataCount = 0;
  let pittaCount = 0;
  let kaphaCount = 0;

  selectedDoshas.forEach(d => {
    if (d === 'Vata') vataCount++;
    if (d === 'Pitta') pittaCount++;
    if (d === 'Kapha') kaphaCount++;
  });

  const total = selectedDoshas.length || 1;
  const vataScore = Math.round((vataCount / total) * 100);
  const pittaScore = Math.round((pittaCount / total) * 100);
  const kaphaScore = Math.round((kaphaCount / total) * 100);

  let primary: DoshaType = 'Vata';

  // Determine dominant or dual dosha
  const max = Math.max(vataScore, pittaScore, kaphaScore);
  const diffVP = Math.abs(vataScore - pittaScore);
  const diffPK = Math.abs(pittaScore - kaphaScore);
  const diffVK = Math.abs(vataScore - kaphaScore);

  if (diffVP <= 10 && diffPK <= 10 && diffVK <= 10) {
    primary = 'Tridoshic';
  } else if (vataScore >= 40 && pittaScore >= 35 && diffVP <= 12) {
    primary = 'Vata-Pitta';
  } else if (pittaScore >= 40 && kaphaScore >= 35 && diffPK <= 12) {
    primary = 'Pitta-Kapha';
  } else if (vataScore >= 40 && kaphaScore >= 35 && diffVK <= 12) {
    primary = 'Vata-Kapha';
  } else if (vataScore === max) {
    primary = 'Vata';
  } else if (pittaScore === max) {
    primary = 'Pitta';
  } else {
    primary = 'Kapha';
  }

  let dominantTraits: string[] = [];
  let recommendations: string[] = [];
  let favoredTastes: string[] = [];
  let avoidTastes: string[] = [];
  let elementSummary = '';

  switch (primary) {
    case 'Vata':
    case 'Vata-Pitta':
      dominantTraits = [
        "Light, airy, quick-thinking, and creative",
        "Tendency towards dry skin, cold extremities, and erratic digestion",
        "Quick to learn and active, but exhausts stamina rapidly under stress"
      ];
      recommendations = [
        "Favor warm, grounding, moist, unctuous (Snigdha) foods enriched with pure cow ghee",
        "Maintain fixed meal times daily to anchor erratic Vishamagni digestion",
        "Avoid cold iced drinks, dry crackers, and raw cold salads",
        "Practice daily warm sesame oil self-massage (Abhyanga) before showering"
      ];
      favoredTastes = ["Sweet (Madhura)", "Sour (Amla)", "Salty (Lavana)"];
      avoidTastes = ["Pungent (Katu)", "Bitter (Tikta)", "Astringent (Kashaya)"];
      elementSummary = "Governed by Air (Vayu) and Space (Akasha) — Needs warmth, grounding fats, and stability.";
      break;

    case 'Pitta':
    case 'Pitta-Kapha':
      dominantTraits = [
        "Sharp intellect, focused ambition, and strong leadership presence",
        "Robust appetite and fast digestion (Tikshnagni); irritated when meals are delayed",
        "Sensitive to heat, prone to hyperacidity, skin rashes, and inflammatory flare-ups"
      ];
      recommendations = [
        "Favor cooling, sweet, bitter, and astringent foods like coconut water, pomegranate, and cucumber",
        "Avoid intensely spicy red chilies, fermented sour foods, vinegar, and hot alcohol",
        "Do not skip meals; drink coriander seed infusion between meals",
        "Engage in evening walks under moonlight and practice cooling Sheetali pranayama"
      ];
      favoredTastes = ["Sweet (Madhura)", "Bitter (Tikta)", "Astringent (Kashaya)"];
      avoidTastes = ["Pungent (Katu)", "Sour (Amla)", "Salty (Lavana)"];
      elementSummary = "Governed by Fire (Agni) and Water (Jala) — Needs cooling, soothing moderation, and hydration.";
      break;

    case 'Kapha':
    case 'Vata-Kapha':
      dominantTraits = [
        "Sturdy, athletic stamina, deep loyalty, and calm grounded demeanor",
        "Slow, steady digestion (Mandagni); gains weight effortlessly",
        "Prone to morning sluggishness, sinus congestion, and water retention"
      ];
      recommendations = [
        "Favor light, warm, dry, and stimulating pungent spiced foods",
        "Enjoy ancient grains like Barley (Yava), Ragi, and spicy Moong soup",
        "Minimize heavy dairy, ice creams, fried sweets, and cold refrigerated foods",
        "Engage in vigorous daily morning exercise and never nap during daytime"
      ];
      favoredTastes = ["Pungent (Katu)", "Bitter (Tikta)", "Astringent (Kashaya)"];
      avoidTastes = ["Sweet (Madhura)", "Sour (Amla)", "Salty (Lavana)"];
      elementSummary = "Governed by Earth (Prithvi) and Water (Jala) — Needs warmth, lightness, and invigorating spices.";
      break;

    default: // Tridoshic
      dominantTraits = [
        "Remarkably balanced constitution with even distribution of Vata, Pitta, and Kapha",
        "Adaptable digestion and resilient immunity across shifting seasons",
        "Mental serenity combined with sustained physical endurance"
      ];
      recommendations = [
        "Follow seasonal Ritucharya changes closely to preserve innate equilibrium",
        "Incorporate all 6 tastes (Shad Rasa) in balanced proportions in principal meals",
        "Maintain regular Dinacharya wake-sleep rhythms and daily mindfulness",
        "Enjoy Tridoshic staples like Moong Dal Kitchari and CCF digestive tea"
      ];
      favoredTastes = ["All 6 Tastes in Harmony (Shad Rasa)"];
      avoidTastes = ["Extreme excess of any single taste"];
      elementSummary = "Harmony of all 5 Mahabhutas (Space, Air, Fire, Water, Earth) — Maintain balance via Ritucharya.";
      break;
  }

  return {
    primary,
    vataScore,
    pittaScore,
    kaphaScore,
    dominantTraits,
    recommendations,
    favoredTastes,
    avoidTastes,
    elementSummary
  };
}

export interface ScoreAssessmentInput {
  shadRasaCount: number; // 1 to 6 tastes present
  freshness: 'fresh_cooked' | 'reheated_same_day' | 'frozen_packaged';
  mealTiming: 'strictly_regular' | 'mostly_regular' | 'irregular_late_nights';
  eatingMindfulness: 'peaceful_no_screens' | 'sometimes_multitasking' | 'always_screens_rushed';
  hydrationPractice: 'warm_water_between_meals' | 'room_temp_often' | 'iced_water_with_meals';
  dinnerTiming: 'before_730pm' | 'around_830pm' | 'after_10pm';
  nightDairyAvoidance: boolean; // avoids curd at night
  oilQuality: 'desi_cow_ghee_mustard_coconut' | 'standard_vegetable_oil' | 'commercial_refined_transfats';
}

export interface ScoreAssessmentResult {
  totalScore: number;
  grade: string;
  badgeColor: string;
  categoryScores: {
    tastes: number;       // max 20
    pranaFreshness: number; // max 20
    agniTiming: number;    // max 25
    hydrationMind: number; // max 20
    compatibility: number; // max 15
  };
  keyStrengths: string[];
  correctiveActions: string[];
}

export function calculateNutritionScore(input: ScoreAssessmentInput): ScoreAssessmentResult {
  let tastes = Math.min(20, Math.round((input.shadRasaCount / 6) * 20));
  
  let pranaFreshness = 0;
  if (input.freshness === 'fresh_cooked') pranaFreshness += 14;
  else if (input.freshness === 'reheated_same_day') pranaFreshness += 8;
  else pranaFreshness += 2;

  if (input.oilQuality === 'desi_cow_ghee_mustard_coconut') pranaFreshness += 6;
  else if (input.oilQuality === 'standard_vegetable_oil') pranaFreshness += 3;
  else pranaFreshness += 0;

  let agniTiming = 0;
  if (input.mealTiming === 'strictly_regular') agniTiming += 13;
  else if (input.mealTiming === 'mostly_regular') agniTiming += 8;
  else agniTiming += 2;

  if (input.dinnerTiming === 'before_730pm') agniTiming += 12;
  else if (input.dinnerTiming === 'around_830pm') agniTiming += 7;
  else agniTiming += 1;

  let hydrationMind = 0;
  if (input.hydrationPractice === 'warm_water_between_meals') hydrationMind += 11;
  else if (input.hydrationPractice === 'room_temp_often') hydrationMind += 7;
  else hydrationMind += 1;

  if (input.eatingMindfulness === 'peaceful_no_screens') hydrationMind += 9;
  else if (input.eatingMindfulness === 'sometimes_multitasking') hydrationMind += 5;
  else hydrationMind += 1;

  let compatibility = 0;
  if (input.nightDairyAvoidance) compatibility += 10;
  else compatibility += 2;
  if (input.hydrationPractice !== 'iced_water_with_meals') compatibility += 5;

  const totalScore = Math.min(100, Math.max(10, tastes + pranaFreshness + agniTiming + hydrationMind + compatibility));

  let grade = "";
  let badgeColor = "";
  if (totalScore >= 85) {
    grade = "Superior Sattvic Diet (Pranashuddha Ahara)";
    badgeColor = "emerald";
  } else if (totalScore >= 70) {
    grade = "Balanced Ayurvedic Nutrition (Samadosha)";
    badgeColor = "teal";
  } else if (totalScore >= 50) {
    grade = "Moderate Balance (Mild Ama Residue)";
    badgeColor = "amber";
  } else {
    grade = "Imbalanced Diet (High Ama & Vitiation Risk)";
    badgeColor = "rose";
  }

  const keyStrengths: string[] = [];
  const correctiveActions: string[] = [];

  if (input.shadRasaCount >= 5) {
    keyStrengths.push("Excellent inclusion of diverse Ayurvedic tastes (Shad Rasa) satisfying cellular cravings.");
  } else {
    correctiveActions.push(`Incorporate missing tastes (Bitter/Astringent/Pungent). You currently have ${input.shadRasaCount}/6 tastes.`);
  }

  if (input.freshness === 'fresh_cooked') {
    keyStrengths.push("High Pranic energy from freshly cooked, non-refrigerated meals.");
  } else {
    correctiveActions.push("Reduce consumption of refrigerated leftovers and packaged goods to avoid accumulating sticky Ama.");
  }

  if (input.dinnerTiming === 'before_730pm') {
    keyStrengths.push("Ideal sunset dinner timing aligns with natural metabolic wind-down and nocturnal liver detox.");
  } else {
    correctiveActions.push("Shift your dinner earlier (before 7:30–8:00 PM) to prevent nocturnal acid reflux and sluggish morning Agni.");
  }

  if (input.hydrationPractice === 'iced_water_with_meals') {
    correctiveActions.push("Avoid iced water during meals; it instantly douses Jatharagni (digestive fire). Switch to warm cumin water.");
  } else {
    keyStrengths.push("Good mindful hydration without extinguishing the digestive fire during digestion.");
  }

  if (!input.nightDairyAvoidance) {
    correctiveActions.push("Avoid consuming curd/yogurt at night; it blocks microcirculatory channels (Srotas) and causes morning congestion.");
  } else {
    keyStrengths.push("Proper avoidance of night curd preserves micro-channels and respiratory health.");
  }

  return {
    totalScore,
    grade,
    badgeColor,
    categoryScores: {
      tastes,
      pranaFreshness,
      agniTiming,
      hydrationMind,
      compatibility
    },
    keyStrengths,
    correctiveActions
  };
}
