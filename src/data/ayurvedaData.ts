import { 
  QuizQuestion, 
  DiseasePlan, 
  SeasonInfo, 
  Recipe, 
  IncompatiblePair, 
  NutrientDeficiency, 
  BudgetTierPlan, 
  TimetableSlot 
} from '../types';

export const SYNOPSIS_DETAILS = {
  title: "AyurWell: Ayurvedic Diet Planning and Nutrient Analysis System",
  subtitle: "Intelligent Personalized Ayurvedic Diet Planning & Nutrient Analysis Platform",
  college: "Thakur College of Science & Commerce",
  accreditation: "Empowered Autonomous College Permanently Affiliated to University of Mumbai (NAAC 'A' Grade, ISO 21001:2018)",
  award: "Best College Award by University of Mumbai (2018-2019)",
  degree: "B.Sc. Information Technology",
  academicYear: "2026–2027",
  guide: "Prof. Jyotsana Anthal",
  students: [
    { name: "Shivani Sanjay Mishra", rollNo: "261730" },
    { name: "Sneha Ajay Dubey", rollNo: "261726" },
    { name: "Sanika Vilas Rewde", rollNo: "261732" }
  ],
  modules: [
    "Disease-Based Personalized Diet Planner",
    "Dosha-Based Diet Recommendation (Vata, Pitta, Kapha)",
    "Seasonal Diet Planner (Ritucharya)",
    "Dosha-Wise Breakfast Planner",
    "Monthly Health Analytics Dashboard",
    "Daily Ayurvedic Health Tips",
    "Ayurvedic Recipe Recommendation",
    "Diet Reminder and Meal Timetable",
    "Women's Health Nutrition Module (PCOS, Pregnancy, Menstruation, Menopause, Anemia)",
    "Ayurvedic Nutrition Score Calculator",
    "Food Compatibility Checker (Viruddha Ahara)",
    "Nutrient Deficiency Predictor",
    "Budget-Based Ayurvedic Diet Planner",
    "Nutritional Analysis and Progress Tracking"
  ]
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Body Frame & Physical Build",
    question: "How would you describe your natural physical frame and weight tendency?",
    options: [
      { text: "Slender, light bones, prominent joints, tends to be underweight or has difficulty gaining weight", dosha: "Vata", description: "Light, dry, mobile qualities of Vata" },
      { text: "Medium frame, athletic, symmetrical muscle tone, gains or loses weight with moderate effort", dosha: "Pitta", description: "Sharp, intense, well-proportioned Pitta structure" },
      { text: "Sturdy, broad frame, thick bones, good endurance, gains weight easily and struggles to lose it", dosha: "Kapha", description: "Heavy, stable, unctuous Kapha constitution" }
    ]
  },
  {
    id: 2,
    category: "Digestive Fire (Agni)",
    question: "How does your digestion and appetite typically behave throughout the day?",
    options: [
      { text: "Irregular (Vishamagni): Sometimes ravenous, sometimes forgot to eat; prone to gas and bloating", dosha: "Vata", description: "Variable digestive power influenced by Vata" },
      { text: "Sharp & Intense (Tikshnagni): Can't skip meals without irritability/acidity; needs meals on time", dosha: "Pitta", description: "High internal metabolic heat and digestive fire" },
      { text: "Slow & Steady (Mandagni): Tolerates missing meals easily; feels full and heavy for hours after eating", dosha: "Kapha", description: "Slow, cool digestive flame requiring pungent spices" }
    ]
  },
  {
    id: 3,
    category: "Skin Texture & Complexion",
    question: "What is your natural skin quality without applying moisturizers or cosmetics?",
    options: [
      { text: "Dry, rough, thin, easily chapped, prone to dryness in cold or windy weather", dosha: "Vata", description: "Dryness (Ruksha) from Air & Space elements" },
      { text: "Warm, reddish or fair, sensitive to sun, prone to redness, moles, or breakouts", dosha: "Pitta", description: "Hot (Ushna) & penetrating qualities from Fire element" },
      { text: "Smooth, soft, moist, thick, supple, prone to excess oiliness and clear glow", dosha: "Kapha", description: "Oily (Snigdha) & cold qualities from Water & Earth" }
    ]
  },
  {
    id: 4,
    category: "Weather & Temperature Sensitivity",
    question: "Which environmental weather makes you feel the most uncomfortable?",
    options: [
      { text: "Cold, dry, and windy days; loves warm sunshine, hot baths, and sweaters", dosha: "Vata", description: "Averse to cold and dryness" },
      { text: "Hot, humid summer weather; craves air conditioning, shade, and ice-cold water", dosha: "Pitta", description: "Averse to excessive external and internal heat" },
      { text: "Cold, damp, rainy, or overcast days; thrives in warm, dry, crisp conditions", dosha: "Kapha", description: "Aggravated by damp, cold, and cloudy environments" }
    ]
  },
  {
    id: 5,
    category: "Sleep Habits",
    question: "How do you experience sleep and waking up in the morning?",
    options: [
      { text: "Light, easily disrupted sleep; mind keeps racing; wakes up easily with 5-6 hours", dosha: "Vata", description: "Unsteady, restless nervous system" },
      { text: "Moderate 7-8 hours; wakes up energized; vivid, colorful, or goal-oriented dreams", dosha: "Pitta", description: "Moderate, focused, and purposeful rest" },
      { text: "Heavy, deep, unbroken sleep; loves snoozing; feels groggy waking up before sunrise", dosha: "Kapha", description: "Deep, stabilizing, restorative heavy sleep" }
    ]
  },
  {
    id: 6,
    category: "Mental Temperament & Stress Response",
    question: "When faced with acute deadlines or high stress, how do your emotions react?",
    options: [
      { text: "Anxiety, worry, racing thoughts, restlessness, overthinking, and feeling overwhelmed", dosha: "Vata", description: "Air element causing mental turbulence" },
      { text: "Impatience, frustration, irritability, perfectionism, anger, or critical attitude", dosha: "Pitta", description: "Fire element causing intense mental heat" },
      { text: "Withdrawal, procrastination, resistance to sudden changes, calmness or emotional comfort eating", dosha: "Kapha", description: "Earth element causing inertia or lethargy" }
    ]
  },
  {
    id: 7,
    category: "Elimination & Bowel Patterns",
    question: "What is your typical bowel movement pattern?",
    options: [
      { text: "Irregular, dry, hard stools, tendency towards constipation or straining", dosha: "Vata", description: "Apana Vata dryness in the colon" },
      { text: "Regular (2-3 times daily), soft, quick, prone to loose stools or burning sensation", dosha: "Pitta", description: "High bile and rapid motility" },
      { text: "Thick, heavy, regular once daily, slow, rarely experiences diarrhea or urgency", dosha: "Kapha", description: "Steady, slow motility with mucus lubrication" }
    ]
  },
  {
    id: 8,
    category: "Speech & Communication",
    question: "How do you naturally express yourself in conversation?",
    options: [
      { text: "Quick, energetic, speaks fast, jumps from topic to topic, highly expressive", dosha: "Vata", description: "Fast, fluctuating expression" },
      { text: "Precise, articulate, convincing, authoritative, direct, and persuasive", dosha: "Pitta", description: "Sharp, organized, and focused expression" },
      { text: "Calm, slow, sweet-toned, deliberate, good listener, thinks before speaking", dosha: "Kapha", description: "Grounding, soothing, and steady communication" }
    ]
  },
  {
    id: 9,
    category: "Physical Stamina & Energy Levels",
    question: "How is your energy expenditure throughout an average day?",
    options: [
      { text: "Bursts of sudden high energy followed by quick exhaustion or fatigue crashes", dosha: "Vata", description: "Erratic energy expenditure" },
      { text: "Strong, sustained stamina with intense focus; pushes through physical limits", dosha: "Pitta", description: "Goal-directed, high metabolic energy" },
      { text: "Slow to get going, but has tremendous endurance and steady physical strength once started", dosha: "Kapha", description: "High natural reserves and robust endurance" }
    ]
  },
  {
    id: 10,
    category: "Memory & Learning Style",
    question: "How does your memory and learning process work best?",
    options: [
      { text: "Grasps new concepts rapidly, but tends to forget just as quickly without repetition", dosha: "Vata", description: "Quick reception, low retention" },
      { text: "Sharp comprehension, methodically memorizes details, grasps logical frameworks clearly", dosha: "Pitta", description: "Analytical, crisp, and organized retention" },
      { text: "Takes time to understand and memorize, but once learned, remembers forever", dosha: "Kapha", description: "Slow to imprint, unshakeable long-term retention" }
    ]
  }
];

export const DISEASE_PLANS: DiseasePlan[] = [
  // Women's Health Nutrition Module (Core requirement from synopsis)
  {
    id: "pcos",
    name: "PCOS / PCOD Reversal & Hormone Balancing",
    ayurvedicTerm: "Artava Kshaya / Kaphaja Granthi",
    category: "Women's Health",
    isWomensHealth: true,
    description: "Personalized Ayurvedic nutritional management for PCOS addressing insulin resistance, hyperandrogenism, irregular ovulation, and Kapha-Vata blockage in the female reproductive channels (Artavavaha Srotas).",
    doshaImbalance: "Kapha aggravation with Vata obstruction (Avarana)",
    dhatuAffected: "Rasa, Meda (adipose tissue), Artava (ovarian/menstrual tissue)",
    keyGoals: [
      "Pacify sluggish Kapha and clear blocked reproductive micro-channels (Srotorodha)",
      "Enhance peripheral insulin sensitivity with bitter (Tikta) and astringent (Kashaya) herbs",
      "Balance LH to FSH ratio and support natural monthly follicular maturation",
      "Incorporate Ayurvedic Seed Cycling to optimize estrogen & progesterone production"
    ],
    dietaryGuidelines: {
      favor: [
        "Ancient whole grains: Barley (Yava), Foxtail millet (Kangni), Ragi, Barnyard millet",
        "Spices: Cinnamon (Dalchini), Fenugreek (Methi seeds), Fennel (Saunf), Turmeric (Haridra)",
        "Cruciferous & bitter vegetables: Methi leaves, Karela (Bitter gourd), Moringa, Lauki",
        "Herbal decoctions: Spearmint tea (anti-androgen), Cinnamon-Methi water",
        "Seed Cycling: Pumpkin + Flax seeds (Days 1-14); Sesame + Sunflower seeds (Days 15-28)"
      ],
      avoid: [
        "Refined carbohydrates, white maida, bakery sweets, refined seed oils",
        "Heavy dairy like buffalo milk, processed cheese, ice creams (clogs channels)",
        "Cold, iced beverages and chilled leftovers (dampens Jatharagni fire)",
        "Excessive sweet, sour, and unctuous deep-fried foods"
      ],
      lifestyleTips: [
        "Perform Surya Namaskar (12 rounds) at sunrise to stimulate metabolism",
        "Avoid sleeping during daytime (Divasvapna aggravates Kapha and insulin resistance)",
        "Castor oil pack on lower abdomen twice weekly during non-bleeding phases"
      ]
    },
    specialTherapy: "Ayurvedic Seed Cycling: Days 1-14 (Follicular Phase) take 1 tbsp each of freshly ground raw Flax & Pumpkin seeds for phytoestrogens; Days 15-28 (Luteal Phase) take 1 tbsp each of roasted Sesame & Sunflower seeds with warm water for zinc and progesterone support.",
    mealPlan: {
      earlyMorning: "Warm water infused with 1/2 tsp Ceylon cinnamon, 1/4 tsp methi powder, and 1 tsp fresh amla juice.",
      breakfast: "Sprouted Moong Dal & Methi Chilla with fresh mint-coriander chutney, accompanied by a cup of warm spearmint tea.",
      midMorning: "Seed cycling mix (1 tbsp freshly ground raw flaxseed + 1 tbsp raw pumpkin seeds) with 4 soaked walnuts.",
      lunch: "1 cup Barley (Yava) khichdi with tender moringa drumstick and bottle gourd (lauki), served with warm cumin spiced digestive buttermilk (Takra).",
      eveningSnack: "Roasted makhana (foxnuts) tossed with turmeric and black pepper, plus CCF (Cumin-Coriander-Fennel) detox tea.",
      dinner: "Light steamed vegetable stew with zucchini, carrots, and yellow moong soup, tempered with cumin and hing before 7:30 PM.",
      bedtime: "Warm water or light almond milk with a pinch of nutmeg and organic Shatavari powder."
    },
    recommendedHerbs: [
      { name: "Shatavari (Asparagus racemosus)", role: "Nourishes follicular growth and harmonizes ovarian hormones" },
      { name: "Kanchnar Guggulu", role: "Classic classical Ayurvedic formulation to dissolve ovarian cysts and glandular swellings" },
      { name: "Methi (Trigonella foenum-graecum)", role: "Enhances insulin sensitivity and regulates blood glucose levels" },
      { name: "Spearmint (Pudina)", role: "Significantly lowers free testosterone and reduces hirsutism" }
    ]
  },
  {
    id: "pregnancy",
    name: "Pregnancy Nutrition & Garbhini Paricharya",
    ayurvedicTerm: "Garbhini Paricharya & Poshan",
    category: "Women's Health",
    isWomensHealth: true,
    description: "Classical Ayurvedic prenatal nutrition following Garbhini Paricharya guidelines to nourish the mother's Rasadi Dhatus, foster optimal fetal development, prevent morning sickness, and ensure smooth delivery.",
    doshaImbalance: "Vata stabilization needed; sensitive Agni with Kapha increase",
    dhatuAffected: "Rasa, Rakta, Mamsa, Shukra / Garbha Dhatu",
    keyGoals: [
      "Trimester-specific Garbhasthapaka (embryo-stabilizing) nourishment",
      "Alleviate nausea, heartburn, and morning sickness through sweet (Madhura) and cooling (Sheetala) foods",
      "Supply natural bioavailable iron, calcium, and essential fatty acids for fetal neurodevelopment",
      "Maintain soft unctuous bowel movements without stimulating uterine contractions"
    ],
    dietaryGuidelines: {
      favor: [
        "A2 Cow's milk infused with green cardamom, saffron (Kesar), and a dash of cow ghee",
        "Sweet juicy fruits: Pomegranate (Dadima), fresh sweet grapes, dates (Khajoor), soaked figs (Anjeer)",
        "Easy-to-digest staples: Shali rice (aged Basmati), moong dal, barley, rolled oats",
        "Nourishing fats: Pure grass-fed cow ghee, cold-pressed coconut oil",
        "Cooked leafy greens: Drumstick leaves (Moringa), spinach, cooked beetroot"
      ],
      avoid: [
        "Raw papaya, raw pineapple, excess fenugreek seeds, and sesame (uterine stimulants)",
        "Spicy, extremely sour, fermented, or stale foods that cause Pitta acidity",
        "Unpasteurized dairy, raw salads that cause Vata gas, excessive caffeine",
        "Fasting or skipping meals"
      ],
      lifestyleTips: [
        "Gentle daily Abhyanga (warm oil massage) on limbs with Dhanwantharam Thailam",
        "Stay emotionally calm and serene (Prasanna Chetas) — Garbha Sanskar music listening",
        "Hydrate frequently with water boiled with coriander seeds and cooled"
      ]
    },
    specialTherapy: "Trimester Protocol: 1st Trimester emphasizes cooling sweet milk and easily digestible porridges; 2nd Trimester emphasizes muscle/bone building with ghee-infused dal and cooked vegetables; 3rd Trimester emphasizes Vata anulomana with unctuous soups and gentle dates.",
    mealPlan: {
      earlyMorning: "4 soaked almonds (peeled) + 2 soaked munakka (raisins) + warm fennel water.",
      breakfast: "Sweet Cardamom Rice Porridge (Kheer made with A2 milk, minimal jaggery, and crushed pistachios) or Warm Oats with stewed apple.",
      midMorning: "Fresh tender coconut water with pulp or 1 fresh sweet pomegranate (Dadima).",
      lunch: "Steamed Basmati rice, Moong dal enriched with 1 tsp Cow Ghee, tender ridge gourd (turai) sabzi, and fresh homemade sweet curd.",
      eveningSnack: "Dry fruit laddu (made of roasted ragi, dates, and almonds) with warm CCF infusion.",
      dinner: "Soft vegetable khichdi made with moong dal and ghee, accompanied by warm bottle gourd soup before 8:00 PM.",
      bedtime: "Warm A2 milk with 2 strands of Kashmiri saffron (Kesar) and 1/4 tsp cardamom powder."
    },
    recommendedHerbs: [
      { name: "Shatavari (Garbhasthapaka)", role: "Strengthens uterine muscles, maintains progesterone, and prepares breast tissue" },
      { name: "Dadima (Pomegranate)", role: "Relieves nausea, replenishes iron, and soothes Pitta" },
      { name: "Ashwagandha (micro-dose)", role: "Strengthens maternal vitality and nervous system" },
      { name: "Amalaki (Indian Gooseberry)", role: "Natural vitamin C to boost iron absorption and immunity" }
    ]
  },
  {
    id: "menstruation",
    name: "Menstruation Diet & Rajodharma Care",
    ayurvedicTerm: "Rajodharma Ahara & Apana Vata Shamana",
    category: "Women's Health",
    isWomensHealth: true,
    description: "Therapeutic cycle care designed to calm Apana Vata, relieve menstrual cramps (dysmenorrhea), prevent heavy bleeding or clotting, and replenish blood (Rakta Dhatu) lost during menstruation.",
    doshaImbalance: "Vata aggravation (Apana Vata) and Pitta heat in Rakta",
    dhatuAffected: "Rasa, Rakta, and Artava Dhatu",
    keyGoals: [
      "Soothe Apana Vata downwards to eliminate uterine spasms and backaches",
      "Replenish hemoglobin and ferritin with natural iron-rich rasayanas",
      "Ease emotional mood swings, bloating, and breast tenderness naturally",
      "Keep digestion warm and light so the body expends energy on cleansing rather than digestion"
    ],
    dietaryGuidelines: {
      favor: [
        "Warm, comforting, spiced soups: Carrot-ginger soup, beetroot-tomato rasam",
        "Iron & Mineral powerhouses: Organic jaggery (Gud), black raisins (Munakka), dates, cooked spinach",
        "Spasmolytic digestive spices: Ajwain (carom seeds), Hing (asafetida), Dry ginger (Sunthi)",
        "Ghee: Helps soothe Vata-induced cramping in lower pelvic region",
        "Hydrating warm herbal teas: Chamomile, Ginger-Jaggery tea, Fennel tea"
      ],
      avoid: [
        "Cold drinks, iced smoothies, carbonated sodas (instantly contracts pelvic capillaries)",
        "Excessive salt (causes water retention and breast tenderness)",
        "Deep fried snacks, heavy meats, spicy chilies (vitiates Rakta and increases flow)",
        "Excessive caffeine and alcohol"
      ],
      lifestyleTips: [
        "Restful period (Vishrama): Limit intense workouts to gentle stretching or slow walking",
        "Place a warm castor oil pack or hot water bag across the pelvic area",
        "Take a warm bath infused with Epsom salts or gentle floral waters"
      ]
    },
    specialTherapy: "Ajwain-Gud Decoction: Boil 1 tsp Ajwain and 1 tbsp grated organic jaggery in 1.5 cups water until reduced to 1 cup. Drink warm morning and evening during first 3 days of cycle for immediate cramp relief.",
    mealPlan: {
      earlyMorning: "Warm Ajwain & Ginger water with a small piece of organic jaggery.",
      breakfast: "Warm Spiced Ragi (Finger Millet) porridge cooked with almond milk, topped with soaked dates and roasted pumpkin seeds.",
      midMorning: "Small bowl of fresh pomegranate arils or 5 soaked munakka (black raisins) with warm water.",
      lunch: "Soft warm Moong Dal Khichdi tempered with ghee, cumin, and hing, paired with roasted beetroot and carrot sabzi.",
      eveningSnack: "Warm Chamomile-Fennel infusion paired with 2 sesame-jaggery (Til-Gud) bites.",
      dinner: "Light red lentil soup with steamed zucchini and soft whole wheat phulka brushed with ghee.",
      bedtime: "Golden turmeric milk with a pinch of nutmeg to relax pelvic muscles and ensure sound sleep."
    },
    recommendedHerbs: [
      { name: "Lodhra (Symplocos racemosa)", role: "Regulates uterine vascular tone and stops excessive blood loss" },
      { name: "Ashoka (Saraca asoca)", role: "Primary uterine tonic that heals the endometrium and soothes pain" },
      { name: "Ajwain (Trachyspermum ammi)", role: "Natural antispasmodic for menstrual cramps and bloating" },
      { name: "Draksha (Vitis vinifera)", role: "Cools Rakta Pitta and replenishes depleted hemoglobin" }
    ]
  },
  {
    id: "menopause",
    name: "Menopause Nutrition & Rajonivritti Care",
    ayurvedicTerm: "Rajonivritti Paricharya",
    category: "Women's Health",
    isWomensHealth: true,
    description: "Comprehensive Ayurvedic nutritional protocol to manage perimenopause and menopause symptoms including hot flashes, night sweats, mood fluctuations, sleep disruption, and bone density loss (Asthi Kshaya).",
    doshaImbalance: "Dual Vata-Pitta aggravation (Vata causes dryness and bone loss, Pitta causes hot flashes)",
    dhatuAffected: "Asthi (Bones), Majja (Nerves), Shukra/Artava (Reproductive), Rasa (Hydration)",
    keyGoals: [
      "Cool internal Pitta fires to drastically diminish hot flashes and night sweats",
      "Hydrate internal tissues and joints to prevent Vata dryness, osteoporosis, and skin aging",
      "Deliver plant-based phytoestrogens and bio-calcium to support Asthi Dhatu (bone tissue)",
      "Soothe the nervous system (Majja Dhatu) to restore deep sleep and emotional serenity"
    ],
    dietaryGuidelines: {
      favor: [
        "Phytoestrogen foods: Soaked flaxseeds, organic soy tempeh, sesame seeds (Til), pomegranate",
        "Bone-strengthening foods: Ragi (Finger millet), moringa drumstick leaves, almond milk, A2 cow ghee",
        "Cooling agents: Aloe vera gel, fresh coconut water, sweet lassi with rose petals, mint",
        "Nerve tonics: Soaked walnuts, soaked almonds, ghee, pumpkin seeds",
        "Herbal drinks: Hibiscus-rose tea, coriander seed water, licorice (Yashtimadhu) infusion"
      ],
      avoid: [
        "Pungent hot spices: Red chilies, cayenne, raw garlic, excess black pepper (triggers hot flashes)",
        "Stimulants: Coffee, alcohol, energy drinks, nicotine (drastically spikes vasomotor symptoms)",
        "Astringent dry snacks like dry crackers and chips (aggravates Vata dryness)",
        "Aged cheeses and fermented foods"
      ],
      lifestyleTips: [
        "Daily full body self-Abhyanga with warm sesame or Mahanarayana oil to prevent joint stiffness",
        "Sheetali and Sheetkari Pranayama (cooling breaths) 10 rounds whenever feeling hot",
        "Practice Yoga Nidra or evening meditation for cortisol regulation"
      ]
    },
    specialTherapy: "Asthi-Poshak Rasayana: Mix 1 tsp white sesame seeds, 1 tsp flaxseeds, and 1/2 tsp Shatavari in warm milk or plant milk with a pinch of cardamom daily to rebuild bone density and soothe vasomotor flashes.",
    mealPlan: {
      earlyMorning: "1 glass of coriander seed water (soaked overnight) with 1 tsp fresh aloe vera juice.",
      breakfast: "Chia & Ragi porridge infused with cardamom, almond milk, and crushed figs.",
      midMorning: "Fresh tender coconut water or sweet pomegranate juice with mint leaves.",
      lunch: "Steamed brown basmati rice with moringa leaves dal, sautéed ash gourd (petha) in ghee, and cooling cucumber raita.",
      eveningSnack: "Hibiscus-Rose cooling tea with a handful of soaked almonds and pumpkin seeds.",
      dinner: "Warm zucchini and yellow mung soup with soft millet rotis and steamed green beans before 7:30 PM.",
      bedtime: "Warm milk with 1/2 tsp Shatavari, 1/4 tsp Ashwagandha, and a pinch of nutmeg."
    },
    recommendedHerbs: [
      { name: "Shatavari (Asparagus racemosus)", role: "Natural plant phytoestrogens to stabilize estrogen decline and hot flashes" },
      { name: "Brahmi (Bacopa monnieri)", role: "Relieves brain fog, mood volatility, anxiety, and enhances sleep quality" },
      { name: "Praval Pishti (Purified Coral)", role: "Classical Ayurvedic source of bio-absorbable calcium for bone mineral density" },
      { name: "Yashtimadhu (Licorice)", role: "Balances estrogenic pathways and soothes mucous membrane dryness" }
    ]
  },
  {
    id: "anemia",
    name: "Anemia & Hemoglobin Restoration",
    ayurvedicTerm: "Pandu Roga Chikitsa",
    category: "Women's Health",
    isWomensHealth: true,
    description: "Holistic protocol to treat nutritional iron deficiency anemia (Pandu Roga). Combines iron-rich Ayurvedic superfoods with natural bioavailability boosters (Agni deepana) and Vitamin C synergy.",
    doshaImbalance: "Pitta-Vata imbalance leading to Rakta Dhatu depletion",
    dhatuAffected: "Rasa and Rakta Dhatu (Blood plasma and red blood cells)",
    keyGoals: [
      "Stimulate liver enzymes (Ranjaka Pitta) responsible for hemoglobin synthesis",
      "Supply highly absorbable dietary iron paired with natural organic ascorbic acid (Amla)",
      "Eliminate fatigue, pale complexion, brittle nails, and breathlessness",
      "Cook meals in traditional cast-iron cookware (Loha Patra) to naturally infuse dietary iron"
    ],
    dietaryGuidelines: {
      favor: [
        "Rakta-nourishing foods: Beetroot, Pomegranate (Dadima), Black raisins (Munakka), Dates",
        "Iron-loaded greens: Moringa (Drumstick leaves), Curry leaves (Kadi patta), Spinach, Methi",
        "Natural sweet enhancers: Sugarcane jaggery, date palm jaggery, raw honey (Madhu)",
        "Vitamin C catalysts: Amla (Amalaki), fresh lemon juice, amla candy",
        "Cook in iron kadai/skillet: Increases food iron content by up to 16%"
      ],
      avoid: [
        "Drinking black tea or coffee immediately before or after meals (tannins block iron absorption)",
        "Consuming high-calcium dairy simultaneously with iron-rich foods (calcium competes with iron)",
        "Overly sour, salty, and burning pungent pickles (vitiates Pitta in liver)",
        "Packaged junk food with zero pranic vitality"
      ],
      lifestyleTips: [
        "Soak 10 black raisins and 2 dried figs overnight in water; drink the water and chew the fruits first thing in morning",
        "Practice Anulom Vilom Pranayama for 15 minutes daily to boost cellular oxygenation",
        "Avoid intense aerobic exhaustion until hemoglobin rises above 11.5 g/dL"
      ]
    },
    specialTherapy: "Ayurvedic Lohasava & Dadima Protocol: Pomegranate juice mixed with 1 tsp fresh Amla juice taken at 11:00 AM daily, coupled with preparing all lentil soups in a seasoned cast-iron pot.",
    mealPlan: {
      earlyMorning: "10 soaked Munakka (black raisins) + 2 soaked figs, along with 1 glass of warm Amla water.",
      breakfast: "Iron-rich Beetroot & Ragi Cheela or Sprouted Moong Poha loaded with curry leaves and peanuts, garnished with fresh lime juice.",
      midMorning: "Fresh Dadima (Pomegranate) juice freshly extracted with a pinch of black salt.",
      lunch: "Steamed rice cooked in iron pot, Moringa leaf dal with generous cumin tadka, steamed carrot-beetroot sabzi, and a slice of lime.",
      eveningSnack: "Roasted sesame seeds with organic jaggery (Til-Gud ball) + warm mint water.",
      dinner: "Nutritious Spinach and Yellow Moong soup with 2 multi-grain phulkas and bottle gourd sabzi before 8:00 PM.",
      bedtime: "Warm almond milk or goat's milk with a pinch of turmeric and saffron."
    },
    recommendedHerbs: [
      { name: "Amalaki (Phyllanthus emblica)", role: "World's most concentrated natural Vitamin C to maximize elemental iron assimilation" },
      { name: "Mandura Bhasma / Punarnava Mandur", role: "Classic Ayurvedic processed iron bhasma that rapidly elevates ferritin without constipation" },
      { name: "Dadima (Punica granatum)", role: "Directly replenishes Rakta Dhatu and clears sallow complexion" },
      { name: "Moringa (Shigru)", role: "Botanical powerhouse containing 3x more iron than spinach and rich folates" }
    ]
  },

  // Metabolic & Digestive Module
  {
    id: "diabetes",
    name: "Diabetes & Insulin Resistance Management",
    ayurvedicTerm: "Madhumeha & Prameha Shamana",
    category: "Metabolic & Digestive",
    isWomensHealth: false,
    description: "Ayurvedic metabolic therapy addressing impaired pancreatic function, high blood sugar, and Kapha-Meda sluggishness through bitter-astringent tastes and low glycemic grains.",
    doshaImbalance: "Kapha-Vata dominant with Medo Dhatu vitiation",
    dhatuAffected: "Meda (Fat), Kleda (Fluid waste), Rasa, and Ojas",
    keyGoals: [
      "Pacify Kapha and clear fatty obstructions around insulin receptors",
      "Incorporate Tikta (Bitter) and Kashaya (Astringent) tastes into every meal",
      "Prevent diabetic neuropathy and kidney strain (Ojas preservation)",
      "Normalize post-prandial glycemic excursions"
    ],
    dietaryGuidelines: {
      favor: [
        "Grains: Barley (Yava) is supreme in Charaka Samhita, Millets (Ragi, Foxtail), Brown Rice",
        "Vegetables: Bitter gourd (Karela), Fenugreek leaves (Methi), Drumstick, Ivy gourd (Kundru)",
        "Spices: Cinnamon, Turmeric (Haridra), Fenugreek powder, Black cumin",
        "Teas: Jamun seed decoction, Methi dana water, Vijaysar wood water",
        "Protein: Sprouted moong, horse gram (Kulthi), roasted chana"
      ],
      avoid: [
        "White sugar, high fructose corn syrup, artificial sweeteners",
        "Refined flours (Maida), white bread, white polished rice, potatoes, sweet fruits (mango, grapes)",
        "Heavy yogurt and cheese at night",
        "Daytime sleeping (Divasvapna)"
      ],
      lifestyleTips: [
        "Morning brisk walk for 45 minutes barefoot on dewy grass if possible",
        "Perform Mandukasana and Kapalbhati pranayama to stimulate pancreas",
        "Drink water stored overnight in a pure copper vessel"
      ]
    },
    mealPlan: {
      earlyMorning: "1 glass of warm water with 1 tsp fenugreek seed powder and 1/2 tsp turmeric.",
      breakfast: "Barley (Yava) and vegetable upma with lots of curry leaves, green beans, and ginger.",
      midMorning: "1 small glass of fresh Karela-Amla juice with a pinch of rock salt.",
      lunch: "2 Barley-Wheat mixed rotis, 1 cup Horse gram (Kulthi) soup, sautéed Ivy gourd (Kundru), and fresh cucumber salad.",
      eveningSnack: "1 handful of roasted chana (Bengal gram) with warm cinnamon-clove tea.",
      dinner: "Light steamed vegetable stew with sprouted moong and ridge gourd before 7:30 PM.",
      bedtime: "1/2 cup warm water with 1/2 tsp Triphala powder for digestive cleansing."
    },
    recommendedHerbs: [
      { name: "Nisha-Amalaki (Turmeric + Amla)", role: "Gold-standard Ayurvedic combination to regulate glycemic levels and prevent diabetic complications" },
      { name: "Gudmar (Gymnema sylvestre)", role: "Known as 'sugar destroyer' — dulls sugar craving and regenerates beta cells" },
      { name: "Jamun Seed (Syzygium cumini)", role: "Contains jamboline which arrests conversion of starch into glucose" },
      { name: "Vijaysar (Pterocarpus marsupium)", role: "Antidiabetic wood that rejuvenates pancreatic endocrine cells" }
    ]
  },
  {
    id: "digestive",
    name: "Digestive Agni Reset & Gut Health (IBS / Acidity / Bloating)",
    ayurvedicTerm: "Grahani & Amlapitta Chikitsa",
    category: "Metabolic & Digestive",
    isWomensHealth: false,
    description: "Re-ignites weak, erratic, or overly acidic digestive fire (Jatharagni) to eliminate toxic undigested residue (Ama), restore intestinal microbiome, and eliminate gas, reflux, and irregular stools.",
    doshaImbalance: "Agni Mandya with Pitta-Vata vitiation",
    dhatuAffected: "Annavaha Srotas and Purishavaha Srotas",
    keyGoals: [
      "Kindle Jatharagni without inflaming stomach lining",
      "Eliminate accumulated Ama (sticky white tongue coating, foul breath, lethargy)",
      "Heal gut permeability and mucosal barrier with therapeutic Takra (Ayurvedic buttermilk)",
      "Establish clockwork digestive rhythm"
    ],
    dietaryGuidelines: {
      favor: [
        "Takra (Buttermilk): Churned yogurt diluted 1:4 with water, roasted cumin, rock salt, and ginger (the nectar for gut health according to Ayurveda)",
        "Digestive teas: CCF Tea (Cumin, Coriander, Fennel seeds in equal ratio)",
        "Easily assimilable grains: Rice kanji (congee), split yellow moong dal khichdi",
        "Spices for Agni: Fresh ginger, black salt (Saindhava), Hing (asafetida), roasted cumin",
        "Cooked vegetables: Lauki, ash gourd, pumpkin, zucchini"
      ],
      avoid: [
        "Raw cold salads, smoothies, iced drinks (douses digestive flame)",
        "Deep fried street snacks, stale leftovers, reheated food (loaded with Ama)",
        "Spicy red chilies, vinegar, tomato paste, hard liquor",
        "Eating when not genuinely hungry (Ajeerna)"
      ],
      lifestyleTips: [
        "Vajrasana posture for 10 minutes immediately following lunch and dinner",
        "Chew a thin slice of fresh ginger with a pinch of rock salt 10 minutes before meals to stimulate digestive juices",
        "Never drink large amounts of water during meals; only small sips of warm water"
      ]
    },
    mealPlan: {
      earlyMorning: "Warm water boiled with 1/2 tsp crushed cumin seeds and 2 mint leaves.",
      breakfast: "Warm Rice & Moong Kanji (congee) tempered with 1/2 tsp ghee, grated ginger, and rock salt.",
      midMorning: "1 glass of fresh spiced Takra (buttermilk churned with roasted jeera and curry leaves).",
      lunch: "Classic Tridoshic Moong Khichdi with steamed bottle gourd (lauki) sabzi.",
      eveningSnack: "Steamed stewed apple seasoned with cinnamon and 1 clove.",
      dinner: "Light carrot-pumpkin soup with 1 soft phulka before 7:30 PM.",
      bedtime: "1/2 tsp Triphala in warm water or castor oil drops for gentle regularity."
    },
    recommendedHerbs: [
      { name: "Trikatu (Ginger, Black Pepper, Pippali)", role: "Potent Agni deepana and Ama pachana formulation" },
      { name: "Takra (Medicinal Buttermilk)", role: "Probiotic digestive nectar described by Charaka as unmatched for Grahani / IBS" },
      { name: "Hingwashtak Churna", role: "Relieves gas, abdominal colic, and bloating within 15 minutes" },
      { name: "Yashtimadhu (Licorice)", role: "Coats and soothes hyperacidic gastric mucosal inflammation" }
    ]
  },
  {
    id: "hypertension",
    name: "Cardiovascular Health & Stress Management",
    ayurvedicTerm: "Rakta Chapa & Hridaya Poshan",
    category: "Cardiovascular & Vitality",
    isWomensHealth: false,
    description: "Soothing cardiovascular regimen utilizing Hridaya rasayanas to regulate blood pressure, calm autonomic nervous tension, reduce arterial stiffness, and promote restful sleep.",
    doshaImbalance: "Vata-Pitta vitiation in Rasa and Rakta",
    dhatuAffected: "Rasa, Rakta, and Manovaha Srotas (Mind channels)",
    keyGoals: [
      "Pacify Vyana Vata responsible for cardiac rhythmic pumping",
      "Cool Sadhaka Pitta to reduce anger, mental intensity, and chronic hypertension",
      "Reduce sodium retention by substituting with mineral-rich Saindhava Lavana",
      "Support vascular endothelial elasticity through adaptogenic herbs"
    ],
    dietaryGuidelines: {
      favor: [
        "Heart-friendly vegetables: Bottle gourd (Lauki juice), Garlic (Rasona in moderate cooked amounts), Beetroot, Celery",
        "Fruits: Sweet pomegranate, watermelon, tender coconut water, amla",
        "Whole grains: Oats, barley, brown basmati rice",
        "Healthy oils: A2 cow ghee in moderation, cold-pressed olive or flaxseed oil",
        "Herbal infusions: Arjuna bark tea, Hibiscus tea, Brahmi tea"
      ],
      avoid: [
        "Processed high-sodium chips, packaged snacks, commercial canned soups",
        "Excessive red meat, saturated cheese, deep fried snacks",
        "Excessive caffeine, energy drinks, nicotine, and late-night alcohol",
        "Holding natural urges (Vega Dharana) such as sleep, yawns, or urination"
      ],
      lifestyleTips: [
        "Practice Shavasana and Bhramari Pranayama (humming bee breath) for 10 minutes at sunset",
        "Warm sesame oil massage on the soles of feet (Padabhyanga) before sleeping to lower blood pressure",
        "Spend 20 minutes in nature or digital-free mindfulness daily"
      ]
    },
    mealPlan: {
      earlyMorning: "1 glass of fresh Lauki (Bottle gourd) juice with 5 mint leaves and a drop of lemon (ensure lauki is not bitter).",
      breakfast: "Warm Oatmeal cooked with almond milk, topped with ground flaxseed and a dash of cinnamon.",
      midMorning: "Fresh tender coconut water or sweet pomegranate arils.",
      lunch: "Steamed brown rice with yellow moong dal cooked with fresh garlic and coriander, accompanied by steamed zucchini.",
      eveningSnack: "1 cup of Arjuna Bark Tea boiled with cardamom and milk, plus a few soaked walnuts.",
      dinner: "Light vegetable soup with mung sprouts and 1 whole grain roti before 7:30 PM.",
      bedtime: "Warm milk with 1/2 tsp Ashwagandha and 1/4 tsp Brahmi for cardiac relaxation and deep sleep."
    },
    recommendedHerbs: [
      { name: "Arjuna (Terminalia arjuna)", role: "Renowned cardiac cardioprotective bark that strengthens heart muscle and stabilizes blood pressure" },
      { name: "Sarpagandha (Rauwolfia serpentina)", role: "Potent classical herb to lower elevated diastolic and systolic pressure safely" },
      { name: "Brahmi (Bacopa monnieri)", role: "Calms central nervous system and mitigates stress-induced arterial constriction" },
      { name: "Ashwagandha (Withania somnifera)", role: "Adaptogen that lowers systemic cortisol and supports restorative sleep" }
    ]
  }
];

export const SEASONS_DATA: SeasonInfo[] = [
  {
    id: "shishira",
    sanskritName: "Shishira Ritu",
    englishName: "Late Winter",
    months: "Mid-January to Mid-March",
    indianCalendarMonths: "Magha & Phalguna",
    doshaState: {
      sanchaya: "Kapha Accumulates (cold dampness builds)",
      prakopa: "Vata Pacified (due to heavy unctuous diet)",
      prashama: "Pitta Calm"
    },
    dominantTastes: "Bitter (Tikta) transitioning to Pungent (Katu)",
    description: "During late winter, cold winds prevail and the internal Agni (digestive fire) concentrates deep inside the stomach, resulting in a very powerful appetite that requires nourishing, warming, and dense foods.",
    recommendedFoods: [
      "Warming wholesome grains: Wheat, Bajra (Pearl millet), Sesame seeds (Til), Jaggery (Gud)",
      "Unctuous fats: Pure Cow Ghee, cold-pressed sesame oil, homemade butter (Makhan)",
      "Nourishing soups: Black urad dal, slow-cooked lentil stews, ginger root soups",
      "Spices: Dry ginger (Sunthi), black pepper, cloves, cinnamon, garlic",
      "Sweet root vegetables: Carrots, sweet potatoes, yams, beetroot"
    ],
    foodsToAvoid: [
      "Cold iced drinks, ice creams, cold water directly from the refrigerator",
      "Light, dry, and airy foods (puffed rice, crackers) that do not satiate strong Agni",
      "Excessive astringent or bitter salads that cause internal chills",
      "Fasting or missing meals (empty strong Agni can burn mother tissues)"
    ],
    lifestyleGuidelines: [
      "Daily full body massage (Abhyanga) with warm sesame or mustard oil",
      "Sunbathing (Surya Snana) during pleasant morning hours",
      "Vigorous physical exercise and yoga to balance accumulated Kapha",
      "Wear warm woolens and stay in insulated environments"
    ],
    immunityLevel: "High"
  },
  {
    id: "vasanta",
    sanskritName: "Vasanta Ritu",
    englishName: "Spring Season",
    months: "Mid-March to Mid-May",
    indianCalendarMonths: "Chaitra & Vaishakha",
    doshaState: {
      sanchaya: "Pitta begins accumulating",
      prakopa: "Kapha Liquefies & Aggravates (allergies, mucus, lethargy)",
      prashama: "Vata Pacified"
    },
    dominantTastes: "Astringent (Kashaya) & Bitter (Tikta)",
    description: "The spring sun warms the earth, causing accumulated winter Kapha to liquefy like snow melting on mountains. This floods the bodily channels, leading to seasonal allergies, spring sluggishness, coughs, and heavy colds.",
    recommendedFoods: [
      "Detoxifying grains: Aged Barley (Yava), Roasted chickpea (Chana), Millet, Quinoa",
      "Bitter and pungent greens: Neem leaves/flowers, Methi, Radish, Bitter gourd (Karela)",
      "Natural sweeteners: Aged honey (Purana Madhu is Kapha-scraping and drying)",
      "Spices: Ginger, Pippali, Black pepper, Turmeric, Ajwain, Mustard seeds",
      "Light pulses: Green moong dal, horse gram (Kulthi)"
    ],
    foodsToAvoid: [
      "Heavy, sweet, and oily foods: Fried samosas, heavy cakes, thick dairy creams",
      "Yogurt (Dahi), curd rice, and cold milk that clog micro-channels",
      "Daytime napping (Divasvapna) which directly surges Kapha toxicity",
      "Sour, salty, and unctuous dishes"
    ],
    lifestyleGuidelines: [
      "Perform seasonal Panchakarma (Vamana or Nasya therapy with Anu Thailam)",
      "Dry powder massage (Udvartana) using chickpea and triphala powder to eliminate cellulite",
      "Active cardio workouts, brisk walking, and dynamic Kapalbhati breathing",
      "Gargle with warm water infused with turmeric and rock salt"
    ],
    immunityLevel: "Medium"
  },
  {
    id: "grishma",
    sanskritName: "Grishma Ritu",
    englishName: "Summer Season",
    months: "Mid-May to Mid-July",
    indianCalendarMonths: "Jyeshtha & Ashadha",
    doshaState: {
      sanchaya: "Vata accumulates (due to severe dryness and dehydration)",
      prakopa: "Pitta Aggravates (heat, rashes, irritability, sunstroke)",
      prashama: "Kapha is completely pacified"
    },
    dominantTastes: "Sweet (Madhura), Liquid (Drava), Cooling (Sheetala)",
    description: "The blazing summer sun draws moisture and sap (Saumya Bala) from plants and humans alike. Digestive fire weakens and turns inward, demanding light, cooling, hydrating, and naturally sweet meals.",
    recommendedFoods: [
      "Hydrating nectars: Tender coconut water, sweet Sattu drink, Sugarcane juice, Watermelon",
      "Cooling herbs: Mint (Pudina), Fennel (Saunf), Cardamom, Rose petals (Gulkand)",
      "Dairy: Fresh sweet milk boiled with cardamom, fresh sweet churned lassi with sugar",
      "Light grains: Basmati rice, soft khichdi with ghee, boiled sago (Sabudana)",
      "Cooling vegetables: Ash gourd, cucumber, snake gourd, bottle gourd (Lauki)"
    ],
    foodsToAvoid: [
      "Hot, fiery pungent spices: Raw red chilies, excess mustard, garlic, raw onions",
      "Alcohol, hot coffee, sour vinegar, fermented and pungent pickles",
      "Overly salty foods that aggravate dehydration",
      "Excessive strenuous workouts under the midday sun"
    ],
    lifestyleGuidelines: [
      "Apply sandalwood paste (Chandana) on forehead and body for instant cooling",
      "Bathe in cool water scented with vetiver (Khus) or rose water",
      "Sheetali Pranayama and moonbathing (Chandra Snana) during balmy evenings",
      "Afternoon short rest in a cool, shaded, fragrant room is permissible in this season"
    ],
    immunityLevel: "Low"
  },
  {
    id: "varsha",
    sanskritName: "Varsha Ritu",
    englishName: "Monsoon Season",
    months: "Mid-July to Mid-September",
    indianCalendarMonths: "Shravana & Bhadrapada",
    doshaState: {
      sanchaya: "Pitta accumulates (acidic rain water & humidity)",
      prakopa: "Vata Peaks & Aggravates (gas, joint pain, erratic digestion)",
      prashama: "Kapha is variable"
    },
    dominantTastes: "Sour (Amla), Salty (Lavana), and Sweet (Madhura)",
    description: "Rains drench the earth, bringing high atmospheric humidity and dampened digestive fire (Agni). Contaminated water and damp air aggravate Vata dosha, triggering joint pain, indigestion, and waterborne imbalances.",
    recommendedFoods: [
      "Freshly prepared hot foods: Piping hot moong dal soup, light khichdi with ghee and hing",
      "Grains: Aged wheat, old rice, barley (Yava), roasted gram flour",
      "Warm digestive spices: Dry ginger, black pepper, ajwain, rock salt, cumin",
      "Purified warm water: Always drink boiled water (Ushanodaka) with dry ginger or tulsi",
      "Digestive aids: Small sips of warm soup seasoned with lemon juice and ghee"
    ],
    foodsToAvoid: [
      "Raw salads, uncooked leafy greens, and cut street food (prone to microbes and gas)",
      "River fish, cold stale food, overnight leftover rice",
      "Excessive river baths or walking in stagnant dirty rainwater",
      "Heavy, hard-to-digest curd/yogurt"
    ],
    lifestyleGuidelines: [
      "Fumigate living spaces with Guggulu, Neem leaves, and Frankincense to repel pests",
      "Keep feet completely dry and warm; apply neem oil to prevent fungal infections",
      "Wear fresh, dry, and warm clothing; avoid sleeping in damp rooms",
      "Undergo Basti therapy (medicated oil enema) — the sovereign treatment for Vata"
    ],
    immunityLevel: "Low"
  },
  {
    id: "sharad",
    sanskritName: "Sharad Ritu",
    englishName: "Autumn Season",
    months: "Mid-September to Mid-November",
    indianCalendarMonths: "Ashwina & Kartika",
    doshaState: {
      sanchaya: "Vata begins pacifying",
      prakopa: "Pitta Erupts / Severe Aggravation (Autumn heat, acidity, skin eruptions)",
      prashama: "Kapha is steady"
    },
    dominantTastes: "Sweet (Madhura), Bitter (Tikta), and Astringent (Kashaya)",
    description: "After the cloudy monsoon rains clear, the sudden blazing autumn sun (known as 'Sharad Arka') bakes the damp earth, causing accumulated Pitta to violently erupt. Fevers, hyperacidity, mouth ulcers, and skin rashes are common.",
    recommendedFoods: [
      "Bitter and cooling tonics: Tikta Ghrita (bitter ghee), Amla, Parwal (pointed gourd), Neem",
      "Sweet soothing fruits: Sweet pomegranate, soaked raisins (Munakka), dates, ripe sweet figs",
      "Grains: Aged Basmati rice, wheat, moong dal, barley",
      "Cooling liquids: Water exposed to moonbeams (Amshudaka), coriander water",
      "Desserts: Kheer (rice pudding with cardamom and saffron) enjoyed during Sharad Purnima"
    ],
    foodsToAvoid: [
      "Sour curd, sour buttermilk, tamarind, vinegar, and fermented batters",
      "Pungent mustard oil, red chilies, excess black pepper, raw garlic",
      "Heavy oily fried foods and sea salt (substitute with rock salt)",
      "Direct exposure to blazing afternoon sun and hot dry winds"
    ],
    lifestyleGuidelines: [
      "Virechana (therapeutic purgation) or Raktamokshana (bloodletting) for chronic skin issues",
      "Moonlight bathing (Chandra Snana) on the terrace to pacify burning Pitta",
      "Wear pearls or cooling white garments",
      "Avoid anger, competitiveness, and aggressive debates"
    ],
    immunityLevel: "Medium"
  },
  {
    id: "hemanta",
    sanskritName: "Hemanta Ritu",
    englishName: "Early Winter",
    months: "Mid-November to Mid-January",
    indianCalendarMonths: "Margashirsha & Pausha",
    doshaState: {
      sanchaya: "Kapha begins healthy accumulation",
      prakopa: "Vata Pacified (due to robust nourishing food)",
      prashama: "Pitta Pacified"
    },
    dominantTastes: "Sweet (Madhura), Sour (Amla), and Salty (Lavana)",
    description: "The cool weather contracts external bodily pores, locking heat into the core. Consequently, Jatharagni (digestive fire) attains its peak strength of the entire year! The body can effortlessly digest rich, unctuous, and heavy nutritious feasts.",
    recommendedFoods: [
      "Rich whole grains: Wheat rotis with ghee, Bajra rotla with jaggery, Makki (corn) roti",
      "Nourishing winter sweets: Gond laddu (edible gum laddu), Methi laddu, Til-Gud chikki",
      "Dairy: Fresh warm milk boiled with saffron and almonds, fresh butter, paneer",
      "Winter roots: White radish (Mooli), carrots, sweet potatoes, beets, amla murabba",
      "Oils: Pure desi cow ghee, cold-pressed sesame oil, mustard oil"
    ],
    foodsToAvoid: [
      "Light, airy, dry foods (puffed rice, dry diet snacks) which leave strong Agni starved",
      "Cold chilled drinks, iced juices, cold salads",
      "Fasting or calorie deprivation (the fire will digest the body's own tissues)",
      "Exposure to cold night drafts without head and ear coverings"
    ],
    lifestyleGuidelines: [
      "Vigorous daily body massage (Abhyanga) with warm medicated oils",
      "Engage in strength training, wrestling, Surya Namaskars, and endurance exercises",
      "Enjoy steam baths (Swedana) and warm water soaks",
      "Sleep in cozy, warm, and draft-free quarters"
    ],
    immunityLevel: "High"
  }
];

export const INCOMPATIBLE_PAIRS: IncompatiblePair[] = [
  {
    foodA: "Milk (Ksheera)",
    foodB: "Sour Fruits & Citrus (Amla / Nimbu)",
    severity: "Severe",
    viruddhaType: "Samyoga Viruddha (Combination Incompatibility)",
    reason: "Milk possesses sweet and cold potency (Madhura & Sheeta), whereas citrus contains intense acid. Mixing them curds milk precipitously in the stomach, producing toxic curdled curdles that coagulate before gastric enzymes can act.",
    healthEffect: "Produces severe toxic Ama, skin diseases (Kustha, eczema, psoriasis), hyperacidity, and histamine overload.",
    ayurvedicRemedy: "Drink warm cumin-coriander water and take 1/2 tsp Triphala with warm water to clear gut channels."
  },
  {
    foodA: "Milk (Ksheera)",
    foodB: "Fish or Sea Food (Matsya)",
    severity: "Severe",
    viruddhaType: "Virya Viruddha (Potency Incompatibility)",
    reason: "Charaka Samhita explicitly forbids this. Milk is Sheeta Virya (cooling potency) while fish is Ushna Virya (hot potency). Their opposing potencies vitiate the blood tissue (Rakta Dhatu) and obstruct the micro-channels (Srotorodha).",
    healthEffect: "Causes leukoderma (vitiligo / Shwitra), severe skin eruptions, blood toxicity, and chronic digestive disorders.",
    ayurvedicRemedy: "Consult an Ayurvedic physician for blood-purifying Khadirarishta and Manjishtadi Kashayam."
  },
  {
    foodA: "Equal Proportions Honey & Ghee",
    foodB: "Honey + Ghee (1:1 Ratio)",
    severity: "Severe",
    viruddhaType: "Matra Viruddha (Quantitative Incompatibility)",
    reason: "When pure raw honey and cow ghee are mixed in equal weight or equal measure (1:1), they produce a chemical reaction that creates free radical toxicity and indigestible complex compounds. In unequal ratios (e.g. 2:1 or 1:2), it is therapeutic nectar.",
    healthEffect: "Generates stubborn Ama, liver congestion, and cellular auto-intoxication.",
    ayurvedicRemedy: "Always consume honey and ghee in unequal proportions by volume (e.g., 2 parts ghee, 1 part honey)."
  },
  {
    foodA: "Heated / Cooked Honey (Madhu)",
    foodB: "Boiling Liquids or Baking (>40°C)",
    severity: "Severe",
    viruddhaType: "Sanskara Viruddha (Processing Incompatibility)",
    reason: "Honey naturally contains complex enzymes and microscopic plant resins. When subjected to temperatures exceeding 40°C (104°F), it forms Hydroxymethylfurfural (HMF) and converts into 'Ama Visha' — a sticky, glue-like toxin that adheres to intestinal walls.",
    healthEffect: "Blocks subtle microcirculatory channels, triggers respiratory allergies, and damages long-term metabolic vitality.",
    ayurvedicRemedy: "Never cook with honey or add it to boiling teas. Only stir into warm or room-temperature beverages."
  },
  {
    foodA: "Banana (Kadali)",
    foodB: "Milk or Yogurt (Dahi)",
    severity: "Moderate",
    viruddhaType: "Krama & Agni Viruddha",
    reason: "Both are sweet and heavy (Guru), but banana is sour in post-digestive taste (Vipaka) while milk is sweet. Together they dampen Jatharagni (digestive fire), alter the intestinal flora, and cause excessive phlegm (Kapha).",
    healthEffect: "Sinus congestion, morning lethargy, heaviness in chest, sluggish metabolism, and weight gain.",
    ayurvedicRemedy: "If having a smoothie, use plant-based almond milk or coconut milk and always add warming cardamom or nutmeg."
  },
  {
    foodA: "Melons (Watermelon / Musk Melon)",
    foodB: "Any other food item",
    severity: "Moderate",
    viruddhaType: "Paka Viruddha (Digestive Speed Incompatibility)",
    reason: "Melons digest within 15–20 minutes because of their high water content. If eaten with grains, dairy, or nuts that take 3–4 hours, the melon gets trapped in the stomach and ferments rapidly into alcohol and sour acid gases.",
    healthEffect: "Violent bloating, sudden flatulence, acid reflux, stomach cramps, and loose stools.",
    ayurvedicRemedy: "'Eat melons alone or leave them alone.' Always consume melons as a standalone snack at least 2 hours apart from meals."
  },
  {
    foodA: "Curd / Yogurt (Dahi)",
    foodB: "Eaten at Night (Nishi Nishiddha)",
    severity: "Moderate",
    viruddhaType: "Kala Viruddha (Time Incompatibility)",
    reason: "Ayurveda strictly advises against eating curd after sunset. Curd is Abhishyandi (blocks tissue channels), heavy, and sour. At night when Kapha naturally peaks, curd causes excessive mucus accumulation and sluggish circulation.",
    healthEffect: "Sinusitis, aggravated asthma, morning joint stiffness, water retention, and skin puffiness.",
    ayurvedicRemedy: "Substitute night curd with light spiced Takra (buttermilk) with roasted cumin or warm spiced milk."
  },
  {
    foodA: "Nightshades (Tomato, Potato, Eggplant)",
    foodB: "Dairy Products (Cream, Cheese, Milk)",
    severity: "Moderate",
    viruddhaType: "Samyoga Viruddha",
    reason: "Nightshades contain solanine and lectins with sour/acidic elements that disrupt the gentle neutral proteins of dairy, leading to inflammatory histamine cascades.",
    healthEffect: "Aggravates arthritis, psoriasis, cystic acne, and chronic inflammation.",
    ayurvedicRemedy: "Use coconut milk or sunflower seed cream instead of dairy in tomato-based curries."
  },
  {
    foodA: "Radish (Mooli)",
    foodB: "Milk (Dugdha)",
    severity: "Severe",
    viruddhaType: "Samyoga Viruddha",
    reason: "Radish has an intensely sharp pungent taste and heating virya, directly conflicting with the cold, sweet nature of milk.",
    healthEffect: "Skin pigment disorders, skin hives, severe indigestion, and respiratory inflammation.",
    ayurvedicRemedy: "Ensure at least 3 hours gap between eating raw radish and drinking milk."
  },
  {
    foodA: "Iced Water",
    foodB: "Hot Oily Meals",
    severity: "Severe",
    viruddhaType: "Upachara Viruddha (Conduct Incompatibility)",
    reason: "Drinking chilled water during or immediately after meals is like pouring ice on a campfire. It instantly solidifies fats and douses Jatharagni, halting digestion midway.",
    healthEffect: "Massive undigested toxic Ama accumulation, dysbiosis, cholesterol crystallization, and chronic fatigue.",
    ayurvedicRemedy: "Sip warm water or ginger water in small sips during meals."
  }
];

export const NUTRIENT_DEFICIENCIES: NutrientDeficiency[] = [
  {
    id: "iron",
    symptom: "Chronic Fatigue, Pale Tongue/Nails, Hair Thinning, Breathlessness",
    suspectedNutrient: "Iron (Ferritin) & Hemoglobin Deficiency",
    ayurvedicDhatu: "Rakta Dhatu Kshaya (Depletion of Blood Tissue)",
    dhatuExplanation: "In Ayurveda, Rakta Dhatu is responsible for 'Jeevana' (life-giving oxygenation and vitality). Its depletion causes pallor (Panduta), dry skin, cold extremities, and severe tiredness.",
    modernClinicalImpact: "Reduced red blood cell count and cellular oxygen transport, leading to cognitive sluggishness and low physical stamina.",
    richFoods: [
      "Moringa (Drumstick leaves) - 3x higher iron than spinach",
      "Pomegranate (Dadima) - revitalizes blood cells",
      "Beetroot & Amla - optimum iron synergy",
      "Organic black raisins (Munakka) & Medjool dates",
      "Black sesame seeds (Kala Til) and organic sugarcane jaggery"
    ],
    herbalRemedies: [
      "Punarnava Mandur - classical Ayurvedic iron herb mineral formulation",
      "Lohasava - fermented herbal wine that enriches blood without constipation",
      "Drakshavaleha - raisin-based medicinal paste for rapid hemoglobin boost"
    ],
    absorptionBoosterTip: "Cook all gravies and dals in an authentic seasoned Cast-Iron Kadai. Always squeeze fresh lemon juice or take with Amla (Vitamin C) to convert non-heme iron to absorbable ferrous state."
  },
  {
    id: "calcium",
    symptom: "Brittle Cracking Nails, Joint Crepitus (Clicking Sounds), Tooth Decay, Osteopenia",
    suspectedNutrient: "Calcium & Vitamin D3 Deficiency",
    ayurvedicDhatu: "Asthi Dhatu Kshaya (Depletion of Bone & Structural Tissue)",
    dhatuExplanation: "Asthi Dhatu provides stability, skeletal framework, and houses bone marrow. Excessive Vata dries out Asthi Dhatu, creating porosity, cracking sounds in joints (Sandhisphutana), and osteoporosis.",
    modernClinicalImpact: "Loss of bone mineral density, elevated risk of micro-fractures, muscle cramping, and neuromuscular excitability.",
    richFoods: [
      "Ragi (Finger Millet) - contains 344mg calcium per 100g (surpassing cow's milk)",
      "White and black sesame seeds (Til) - unmatched plant bio-calcium source",
      "Moringa leaves and pods",
      "A2 Desi Cow's Milk and homemade paneer",
      "Soaked peeled almonds and chia seeds"
    ],
    herbalRemedies: [
      "Praval Pishti - processed coral calcium, exceptionally bioavailable and Pitta cooling",
      "Mukta Shukti Bhasma - mother-of-pearl calcium matrix",
      "Hadjod (Cissus quadrangularis) - famed 'bone setter' herb that accelerates osteoblast synthesis"
    ],
    absorptionBoosterTip: "Calcium requires fat-soluble carriers to reach bone matrix. Consume calcium foods alongside pure A2 Desi Cow Ghee and spend 20 minutes in early morning sunshine (Surya Snana) for Vitamin D activation."
  },
  {
    id: "b12",
    symptom: "Tingling / Numbness in Hands or Feet (Pins and Needles), Brain Fog, Mood Swings",
    suspectedNutrient: "Vitamin B12 (Cobalamin) & Folate",
    ayurvedicDhatu: "Majja Dhatu Kshaya & Vata Vitiation in Manovaha Srotas",
    dhatuExplanation: "Majja Dhatu governs the central nervous system, brain tissues, and marrow. When vitiated by Vata, nerve conduction slows down, triggering neuropathic tingling (Suptata) and mental haze.",
    modernClinicalImpact: "Myelin sheath demyelination, megaloblastic anemia, and elevated homocysteine levels affecting vascular health.",
    richFoods: [
      "Fresh A2 Desi Cow Milk and freshly set homemade probiotic curd (Dahi)",
      "Takra (Ayurvedic Buttermilk) fermented with indigenous lactic cultures",
      "Fermented kanji water (beetroot and mustard seed traditional drink)",
      "Sprouted legumes and nutritional yeast"
    ],
    herbalRemedies: [
      "Brahmi (Bacopa monnieri) - regenerates nerve synapses and cognitive clarity",
      "Ashwagandha (Withania somnifera) - proven neuroprotective adaptogen",
      "Shankhpushpi (Convolvulus pluricaulis) - enhances neurotransmitter balance"
    ],
    absorptionBoosterTip: "Vitamin B12 relies entirely on strong stomach acid (Agni) and intrinsic factor. Take 1/2 tsp fresh grated ginger with black salt before meals to normalize parietal cell secretion."
  },
  {
    id: "zinc",
    symptom: "Frequent Infections, Slow Wound Healing, White Spots on Nails, Loss of Taste",
    suspectedNutrient: "Zinc & Essential Trace Minerals",
    ayurvedicDhatu: "Ojas Depletion & Rasa Dhatu Mandya",
    dhatuExplanation: "Ojas is the supreme essence of all seven Dhatus, representing biological immunity, cellular radiance, and defensive vitality. Zinc deficiency directly manifests as weak Vyadhikshamatva (immune failure).",
    modernClinicalImpact: "Impaired T-cell immune response, impaired collagen synthesis, hormonal imbalances, and recurrent respiratory infections.",
    richFoods: [
      "Raw pumpkin seeds (Pepitas) - powerhouse of natural zinc",
      "Watermelon seeds and sunflower seeds",
      "Whole lentils like black gram (Urad) and chickpeas (Chana)",
      "Cashews, walnuts, and whole sesame seeds"
    ],
    herbalRemedies: [
      "Yashad Bhasma - classical Ayurvedic organic zinc preparation",
      "Giloy / Guduchi (Tinospora cordifolia) - the ultimate 'Amrita' immune modulator",
      "Tulsi (Holy Basil) decoctions for respiratory resilience"
    ],
    absorptionBoosterTip: "Always soak seeds and legumes for 6–8 hours prior to cooking to neutralize phytates that bind to zinc and prevent its absorption."
  },
  {
    id: "magnesium",
    symptom: "Night Muscle Cramps, Restless Leg Syndrome, Insomnia, Constipation",
    suspectedNutrient: "Magnesium & Cellular Electrolytes",
    ayurvedicDhatu: "Mamsa Dhatu (Muscle) & Apana Vata Hyper-Excitability",
    dhatuExplanation: "Mamsa Dhatu governs muscular strength, contraction, and tone. Magnesium deficiency manifests as stiffness (Stambha), tremors, and hyper-contractility of smooth muscle fibers.",
    modernClinicalImpact: "Disrupted neuromuscular transmission, prolonged cardiac QT interval risk, vascular hypertension, and chronic insomnia.",
    richFoods: [
      "Dark leafy greens: Spinach, methi, amaranth (Chaulai)",
      "Raw cacao / 85%+ dark dark chocolate in moderation",
      "Soaked almonds and pumpkin seeds",
      "Black beans, rajma, and brown basmati rice",
      "Avocados and bananas"
    ],
    herbalRemedies: [
      "Jatamansi (Nardostachys jatamansi) - deep neuromuscular sedative",
      "Tagara (Valeriana wallichii) - relieves muscle spasms and induces restorative sleep",
      "Ashwagandha root powder cooked in warm milk"
    ],
    absorptionBoosterTip: "Take an Epsom salt (Magnesium sulfate) foot soak for 15 minutes before bed; transdermal magnesium bypasses compromised digestive tracts effortlessly."
  }
];

export const BUDGET_PLANS: BudgetTierPlan[] = [
  {
    tierId: "low",
    title: "Affordable / Student Ayurvedic Plan",
    budgetRange: "₹80 – ₹130 / day (~₹2,500 – ₹3,500 / month)",
    targetAudience: "Students, budget-conscious individuals, and large families seeking high nutrition at minimal cost",
    philosophy: "Authentic Ayurveda proves that true healing does not require imported exotic superfoods. India's ancient humble pantry staples—Moong Dal, Ragi, Lauki, Jaggery, Cumin, and Amla—provide 100% of vital RDA vitamins, minerals, and Tridoshic balance at a fraction of the cost.",
    keyAffordableSuperfoods: [
      "Split Yellow Moong Dal (High protein, easiest on digestive Agni, ₹110/kg)",
      "Ragi / Nachni flour (₹45/kg, contains more calcium than costly dairy)",
      "Seasonal Gourds: Lauki, Turai, Pumpkin (High fiber, cooling, ₹30/kg)",
      "Desi Sugarcane Jaggery & Black Raisins (Pure iron & minerals, ₹60/kg)",
      "Amla (Fresh in season: ₹40/kg; richest Vitamin C on earth)",
      "Sprouted Green Moong & Roasted Bengal Gram (Chana)"
    ],
    dailyMeals: {
      breakfast: "Spiced Ragi Porridge sweetened with a touch of jaggery and pinch of cinnamon, or Sprouted Moong Poha with roasted peanuts.",
      lunch: "1 cup Yellow Moong Dal cooked with cumin and turmeric, 2 soft whole wheat phulkas, sautéed seasonal pumpkin or bottle gourd sabzi, and homemade buttermilk.",
      snack: "Handful of roasted chana (Bengal gram) with hot ginger-tulsi tea.",
      dinner: "Warm, light Moong Dal Khichdi tempered with 1/2 tsp ghee, cumin, and hing, paired with roasted papad before 7:30 PM."
    },
    weeklyGroceryEstimate: "Staples (Atta, Ragi, Moong Dal, Rice, Jaggery): ~₹350; Fresh local vegetables: ~₹200; Spices & lemon: ~₹50. Total: ~₹600/week per person.",
    costSavingTips: [
      "Buy whole grains and lentils in monthly bulk from local APMC wholesale mandis",
      "Sprout moong at home using a clean damp cloth; it increases protein availability by 300% for free!",
      "Cook with seasonal local produce rather than off-season refrigerated exotic vegetables"
    ]
  },
  {
    tierId: "moderate",
    title: "Balanced Family Ayurvedic Wellness Plan",
    budgetRange: "₹160 – ₹250 / day (~₹5,000 – ₹7,500 / month)",
    targetAudience: "Working professionals, active families, and individuals seeking optimal wellness with premium staple enhancements",
    philosophy: "Combines classical Ayurvedic kitchen staples with pure grass-fed A2 Cow Ghee, organic nuts, cold-pressed oils, seed cycling additions, and therapeutic digestive herbs to promote peak immunity and sustained mental stamina.",
    keyAffordableSuperfoods: [
      "Pure Desi Cow A2 Bilona Ghee (The premier Rasayana for Ojas and Agni)",
      "Organic dry fruits: Mamra almonds, Munakka raisins, Kashmiri walnuts",
      "Ancient heirloom grains: Kangni (Foxtail millet), Brown Basmati, Barley",
      "Seed cycling quartet: Raw Pumpkin, Flax, Sesame, and Sunflower seeds",
      "Cold-pressed virgin coconut and sesame oils"
    ],
    dailyMeals: {
      breakfast: "Steamed Vegetable Upma with roasted almonds and curry leaves, or Sprouted Besan Chilla with fresh mint chutney + warm Golden Haldi tea.",
      lunch: "Brown Basmati rice, Drumstick (Moringa) Sambhar or Dal Tadka with 1 tsp A2 Cow Ghee, sautéed French beans & carrots, and fresh cucumber-curd raita.",
      snack: "Roasted Foxnuts (Makhana) tossed in ghee and rock salt, accompanied by a cup of CCF (Cumin-Coriander-Fennel) digestive infusion.",
      dinner: "Wholesome Multigrain Rotis, Palak Paneer or Tofu curry cooked in cold-pressed oil, accompanied by warm vegetable soup."
    },
    weeklyGroceryEstimate: "Organic Staples & Millets: ~₹450; A2 Ghee & Dairy: ~₹400; Fresh vegetables & fruits: ~₹350; Dry fruits & seeds: ~₹250. Total: ~₹1,450/week.",
    costSavingTips: [
      "Make your own A2 Cow Ghee at home by churning cream collected from local A2 milk",
      "Roast makhanas and seeds in batches on weekends for convenient weekday snacking",
      "Freeze freshly chopped herbs (mint, coriander) with lemon juice in ice trays for instant flavor"
    ]
  },
  {
    tierId: "premium",
    title: "Royal Rejuvenation / Rasayana Plan",
    budgetRange: "₹350+ / day (~₹11,000+ / month)",
    targetAudience: "Health seekers undergoing Panchakarma rejuvenation, luxury wellness enthusiasts, and restorative therapy patients",
    philosophy: "Inspired by royal Ayurvedic Rasayana traditions of kings (Raja Chikitsa). Incorporates rare medicinal superfoods—pure Kashmiri Kesar, organic Himalayan Shilajit, wild-harvested Shatavari, Medhya herbs, and cold-pressed organic nut milks for cellular longevity (Vayasthapana).",
    keyAffordableSuperfoods: [
      "Pure Kashmiri Mongra Saffron (Kesar) - cell rejuvenator & skin radiance",
      "Pure Himalayan Gold Grade Shilajit (Rich in fulvic acid & 84 ionic minerals)",
      "Organic Shatavari & Ashwagandha root powders",
      "Cold-pressed virgin walnut, almond, and black seed (Kalonji) oils",
      "Organic Medjool dates, Afghani figs, and Macadamia nuts"
    ],
    dailyMeals: {
      breakfast: "Warm Spiced Quinoa & Almond Porridge simmered in fresh almond milk with crushed green cardamom, Kashmiri saffron strands, and Afghani figs.",
      lunch: "Heritage Red Rice, Organic Panchmel Dal finished with hand-churned Vedic A2 Ghee, stir-fried Asparagus & zucchini, and fresh digestive pomegranate raita.",
      snack: "Avocado & sprouted bean salad with cold-pressed olive oil dressing and herbal Hibiscus-Rose infusion.",
      dinner: "Slow-simmered Ayurvedic botanical stew with wild morels, ash gourd, and soft gluten-free sourdough roti before 7:30 PM.",
      bedtime: "Restorative Moon Milk: Warm A2 milk infused with Ashwagandha, organic nutmeg, Kashmiri saffron, and raw crushed pistachios."
    },
    weeklyGroceryEstimate: "Rasayana herbs & Saffron: ~₹800; Premium dry fruits & nuts: ~₹600; Organic heirloom vegetables: ~₹600; A2 Dairy & Specialty oils: ~₹600. Total: ~₹2,600/week.",
    costSavingTips: [
      "Source certified organic herbs directly from reputable Ayurvedic cooperatives (e.g., Kottakkal, AVS)",
      "Use vacuum containers to preserve delicate volatile oils in saffron and expensive nuts",
      "Measure potent rasayanas with micro-spoons to eliminate wasteful overuse"
    ]
  }
];

export const RECIPES: Recipe[] = [
  {
    id: "tridoshic-kitchari",
    title: "Classical Tridoshic Kitchari",
    sanskritName: "Shad-Rasa Tridosha Shamaka Kitchari",
    category: "Lunch",
    doshaSuitability: ["Vata", "Pitta", "Kapha"],
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 2,
    calories: 320,
    protein: "14g",
    carbs: "52g",
    fats: "6g",
    keyMicronutrients: ["Iron: 3.8mg", "Folate: 180mcg", "Magnesium: 95mg", "Potassium: 420mg"],
    shadRasa: ["Sweet (Madhura)", "Astringent (Kashaya)", "Pungent (Katu)"],
    benefits: [
      "Perfect balanced protein combining split moong dal and aged basmati rice",
      "Cleanses sticky metabolic toxins (Ama) from gastrointestinal tract",
      "Gentle enough for infants, convalescents, and detox cleanses alike",
      "Pacifies all three doshas simultaneously"
    ],
    ingredients: [
      "1/2 cup aged Basmati rice (soaked for 20 mins)",
      "1/2 cup split yellow Moong dal (washed thoroughly)",
      "1 tbsp pure Desi Cow Ghee",
      "1 tsp cumin seeds (Jeera)",
      "1/2 tsp mustard seeds",
      "1/4 tsp turmeric powder (Haridra)",
      "1 pinch Hing (Asafetida)",
      "1 inch fresh ginger (finely grated)",
      "4 cups filtered water",
      "1/2 tsp Saindhava Lavana (rock salt)",
      "Fresh coriander leaves for garnish"
    ],
    instructions: [
      "Rinse the rice and yellow moong dal together until the water runs completely clear.",
      "In a heavy-bottomed pot or pressure cooker, heat the cow ghee over medium flame.",
      "Add cumin seeds, mustard seeds, and pinch of hing. Allow seeds to sputter gently.",
      "Stir in grated ginger and turmeric powder, releasing the rich golden aroma.",
      "Add the drained rice and dal, stirring gently for 1 minute to coat every grain in spiced ghee.",
      "Pour in 4 cups of hot water and rock salt. Bring to a gentle rolling boil.",
      "Reduce heat to low, cover with lid, and simmer for 20-25 minutes until soft, porridge-like consistency.",
      "Garnish with fresh chopped coriander and serve warm with a squeeze of lime."
    ],
    ayurvedicNote: "According to Charaka Samhita, Kitchari gives rest to overworked digestive enzymes while maintaining stable blood sugar and vitality."
  },
  {
    id: "golden-haldi-milk",
    title: "Restorative Golden Turmeric Latte (Ojas Drink)",
    sanskritName: "Haridra Dugdha / Ojasvardhaka",
    category: "Beverages & Teas",
    doshaSuitability: ["Vata", "Kapha"],
    prepTime: "5 mins",
    cookTime: "8 mins",
    servings: 1,
    calories: 165,
    protein: "7g",
    carbs: "14g",
    fats: "8g",
    keyMicronutrients: ["Calcium: 240mg", "Curcumin: 250mg", "Zinc: 1.2mg"],
    shadRasa: ["Sweet (Madhura)", "Bitter (Tikta)", "Pungent (Katu)"],
    benefits: [
      "Curcumin paired with piperine boosts cellular anti-inflammatory action by 2000%",
      "Induces peaceful slow-wave sleep and eases joint soreness",
      "Nourishes Ojas (supreme immunity and cellular vitality)",
      "Soothes respiratory inflammation and dry cough"
    ],
    ingredients: [
      "1 cup whole A2 Cow Milk (or creamy almond milk)",
      "1/2 tsp organic high-curcumin Turmeric powder",
      "1 crack of freshly ground Black Pepper (essential for absorption)",
      "1/4 tsp green cardamom powder",
      "1 pinch organic nutmeg (Jaiphal)",
      "1/2 tsp Desi Cow Ghee",
      "1 tsp raw honey or jaggery (added when lukewarm)"
    ],
    instructions: [
      "Pour milk into a small saucepan and bring to a gentle simmer over medium-low heat.",
      "Whisk in turmeric, freshly cracked black pepper, cardamom powder, and nutmeg.",
      "Add 1/2 tsp ghee and simmer gently for 4–5 minutes, allowing spices to infuse.",
      "Remove from flame and let it cool slightly until comfortably warm to the touch.",
      "Stir in raw honey or jaggery (never add honey to boiling hot liquids).",
      "Pour into your favorite cup and drink slowly before bedtime."
    ],
    ayurvedicNote: "Nutmeg is a natural Ayurvedic sedative (Nidrajanana), while black pepper provides piperine to multiply curcumin's bioavailability."
  },
  {
    id: "ccf-tea",
    title: "CCF Tridoshic Digestive Tea",
    sanskritName: "Tridoshahara Deepana Paniya",
    category: "Beverages & Teas",
    doshaSuitability: ["Vata", "Pitta", "Kapha"],
    prepTime: "2 mins",
    cookTime: "7 mins",
    servings: 2,
    calories: 12,
    protein: "0.5g",
    carbs: "2g",
    fats: "0.2g",
    keyMicronutrients: ["Volatile terpenes", "Thymol", "Linalool"],
    shadRasa: ["Pungent (Katu)", "Bitter (Tikta)", "Sweet (Madhura)"],
    benefits: [
      "World's most famous Ayurvedic digestive formulation (Cumin, Coriander, Fennel)",
      "Relieves abdominal gas, bloating, and water retention gently",
      "Cools urinary tract while kindling stomach fire without aggravating Pitta",
      "Ideal for sipping throughout the day between meals"
    ],
    ingredients: [
      "1/2 tsp whole Cumin seeds (Jeera)",
      "1/2 tsp whole Coriander seeds (Dhaniya)",
      "1/2 tsp whole Fennel seeds (Saunf)",
      "3.5 cups fresh filtered water",
      "Optional: 1 thin slice of fresh ginger (omit if high Pitta/acidity)"
    ],
    instructions: [
      "Lightly bruise whole seeds with a mortar and pestle to release volatile medicinal oils.",
      "In a stainless steel kettle or saucepan, bring water and seeds to a boil.",
      "Lower heat to a gentle simmer for 5–7 minutes until water turns light golden amber.",
      "Strain into a thermos flask and sip warm throughout the day between meals."
    ],
    ayurvedicNote: "Cumin ignites Agni; Coriander cools excess heat; Fennel harmonizes digestion and relieves spasmodic colic."
  },
  {
    id: "moringa-dal",
    title: "Moringa & Moong Iron-Rich Dal",
    sanskritName: "Shigru Patra Mudga Yusha",
    category: "Lunch",
    doshaSuitability: ["Vata", "Kapha"],
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    calories: 210,
    protein: "13g",
    carbs: "32g",
    fats: "4g",
    keyMicronutrients: ["Iron: 5.4mg", "Vitamin A: 1200IU", "Calcium: 180mg", "Vitamin C: 45mg"],
    shadRasa: ["Astringent (Kashaya)", "Bitter (Tikta)", "Pungent (Katu)"],
    benefits: [
      "Rapidly combats anemia and replenishes depleted Rakta Dhatu",
      "High natural bioavailable iron paired with Moringa's Vitamin C",
      "Clears arterial stiffness and supports joint flexibility",
      "Easy on digestion while providing sustained cellular energy"
    ],
    ingredients: [
      "1 cup fresh tender Moringa (drumstick) leaves (washed and destemmed)",
      "3/4 cup yellow split moong dal",
      "1 medium tomato (finely chopped)",
      "1 tsp cumin seeds",
      "1/2 tsp turmeric powder",
      "1/4 tsp hing (asafetida)",
      "2 cloves garlic (crushed)",
      "1 tbsp ghee or cold-pressed sesame oil",
      "1 tsp lemon juice",
      "Rock salt to taste"
    ],
    instructions: [
      "Cook yellow moong dal with turmeric, chopped tomato, and 3 cups water until completely soft.",
      "In a pan, heat ghee. Add cumin seeds, hing, and crushed garlic until fragrant.",
      "Add fresh washed moringa leaves and sauté for 2 minutes until wilted.",
      "Pour cooked moong dal into the sautéed leaves. Stir well and simmer for 5 minutes.",
      "Season with rock salt and a squeeze of fresh lemon juice before serving."
    ],
    ayurvedicNote: "Moringa is referred to as 'Shigru' (moves swiftly like an arrow) in Sanskrit because it penetrates deep tissues rapidly."
  },
  {
    id: "spiced-ragi-porridge",
    title: "Warm Spiced Ragi Calcium Porridge",
    sanskritName: "Nachni Madhura Yavagu",
    category: "Breakfast",
    doshaSuitability: ["Vata", "Pitta"],
    prepTime: "5 mins",
    cookTime: "10 mins",
    servings: 1,
    calories: 240,
    protein: "6g",
    carbs: "46g",
    fats: "3.5g",
    keyMicronutrients: ["Calcium: 345mg", "Dietary Fiber: 7.2g", "Iron: 3.9mg"],
    shadRasa: ["Sweet (Madhura)", "Astringent (Kashaya)"],
    benefits: [
      "Richest plant source of calcium for strong bones (Asthi Dhatu)",
      "Low glycemic complex carbs ensure steady morning energy without insulin spikes",
      "Alleviates morning Vata restlessness and nourishes muscle tissue",
      "Ideal breakfast for women with PCOS, osteoporosis, or pregnancy"
    ],
    ingredients: [
      "3 tbsp organic Ragi (finger millet) flour",
      "1.5 cups water or light milk (almond or A2 cow milk)",
      "1 tbsp organic grated jaggery (Gud)",
      "1/4 tsp green cardamom powder",
      "1 pinch ground cinnamon",
      "1 tsp roasted sesame seeds (Til) for topping",
      "3 chopped soaked dates"
    ],
    instructions: [
      "In a small bowl, whisk ragi flour with 1/2 cup cold water to form a smooth lump-free slurry.",
      "Bring remaining 1 cup of water or milk to a boil in a saucepan.",
      "Slowly pour the ragi slurry into boiling water while continuously stirring to prevent lumps.",
      "Cook on medium-low flame for 6–8 minutes until it turns glossy and thickens.",
      "Add jaggery, cardamom powder, and cinnamon. Stir until jaggery is dissolved.",
      "Pour into bowl, top with roasted sesame seeds and chopped dates. Serve warm."
    ],
    ayurvedicNote: "Ragi is Cooling and Sweet, exceptionally beneficial for soothing agitated Pitta and rebuilding depleted bone mineral matrix."
  },
  {
    id: "spiced-takra",
    title: "Ayurvedic Healing Takra (Digestive Buttermilk)",
    sanskritName: "Samskrita Takra (Amrita of the Gut)",
    category: "Beverages & Teas",
    doshaSuitability: ["Vata", "Pitta", "Kapha"],
    prepTime: "5 mins",
    cookTime: "0 mins",
    servings: 1,
    calories: 55,
    protein: "3.5g",
    carbs: "4g",
    fats: "1.8g",
    keyMicronutrients: ["Probiotics: Billions CFU", "Vitamin B12: 0.5mcg", "Calcium: 110mg"],
    shadRasa: ["Astringent (Kashaya)", "Sour (Amla)", "Sweet (Madhura)"],
    benefits: [
      "Celebrated by Charaka: 'He who drinks Takra daily never suffers from disease'",
      "Natural bioavailable probiotic that resets disturbed microbiome after antibiotics",
      "Remarkable therapeutic remedy for IBS, hemorrhoids, and ulcerative tendencies",
      "Light (Laghu) on digestion unlike heavy curd/yogurt"
    ],
    ingredients: [
      "1/4 cup fresh homemade organic curd/yogurt",
      "3/4 cup cool filtered water (1:4 ratio)",
      "1/2 tsp roasted cumin powder (Bhuna Jeera)",
      "1/4 tsp Saindhava Lavana (rock salt)",
      "1 sprig fresh curry leaves (bruised)",
      "1/2 tsp fresh grated ginger juice",
      "Fresh chopped coriander leaves"
    ],
    instructions: [
      "Place curd and water in a blender or traditional wooden churner (Mathani).",
      "Churn vigorously for 1–2 minutes until frothy. Skim off any thick butter fat floating on top.",
      "Add roasted cumin powder, rock salt, ginger juice, and bruised curry leaves.",
      "Whisk for another 10 seconds to blend the therapeutic spices.",
      "Garnish with chopped coriander and drink immediately with or right after lunch."
    ],
    ayurvedicNote: "Takra contains the Kashaya (astringent) taste which heals gut epithelial lining and prevents leaky gut syndrome."
  }
];

export const DINACHARYA_TIMETABLE: TimetableSlot[] = [
  {
    time: "05:30 AM – 06:00 AM",
    ayurvedicKala: "Brahma Muhurta (Vata Kala)",
    activity: "Awakening & Elimination",
    title: "Sacred Awakening (Brahma Muhurta)",
    guideline: "Awaken 96 minutes before sunrise when Sattva guna dominates the atmosphere. Wash eyes with cool rose water, scrape tongue with a copper cleaner to remove overnight Ama, and evacuate bowels naturally.",
    category: "wake"
  },
  {
    time: "06:15 AM – 06:30 AM",
    ayurvedicKala: "Ushanodaka Pana",
    activity: "Morning Detox Hydration",
    title: "Warm Water Therapy (Ushanodaka)",
    guideline: "Sip 1–2 glasses of warm water infused with cumin or lemon. Stretches gastrocolic reflex, flushes renal toxins, and stimulates peristalsis without taxing digestion.",
    category: "drink"
  },
  {
    time: "08:00 AM – 08:45 AM",
    ayurvedicKala: "Kapha Kala (Morning Agni Igniting)",
    activity: "Dosha-Wise Breakfast",
    title: "Nutritious Grounding Breakfast",
    guideline: "Eat when true hunger arises. Vata benefits from warm spiced ragi/oats with ghee; Pitta enjoys sweet fruits and poha; Kapha benefits from light roasted moong chilla with ginger tea.",
    category: "breakfast"
  },
  {
    time: "12:30 PM – 01:30 PM",
    ayurvedicKala: "Pitta Kala (Peak Solar Energy)",
    activity: "Principal Meal of the Day",
    title: "The Chief Meal (Lunch)",
    guideline: "The sun is at its highest zenith, mirroring maximum Jatharagni fire inside your belly. This should be your largest, most nourishing meal. Include all 6 tastes (Shad Rasa) and finish with a glass of spiced Takra.",
    category: "lunch"
  },
  {
    time: "04:30 PM – 05:00 PM",
    ayurvedicKala: "Vata Kala (Afternoon Dip)",
    activity: "Rejuvenating Herbal Infusion",
    title: "Afternoon Herbal Elixir & Light Snack",
    guideline: "Sip warm CCF Tea or Hibiscus-Coriander infusion with a small handful of roasted makhana (foxnuts) or soaked almonds. Revives nervous system without artificial caffeine crashes.",
    category: "snack"
  },
  {
    time: "07:00 PM – 07:45 PM",
    ayurvedicKala: "Sandhya Kala (Sunset)",
    activity: "Light Digestible Dinner",
    title: "Early Restorative Dinner",
    guideline: "Consume dinner before sunset or at least 2.5 hours before sleeping. Must be light, warm, and soup-based (such as vegetable khichdi or mung soup) to allow liver detox during deep sleep.",
    category: "dinner"
  },
  {
    time: "09:30 PM – 10:00 PM",
    ayurvedicKala: "Kapha Transition to Sleep",
    activity: "Night Routine & Nidra",
    title: "Golden Milk & Restorative Slumber",
    guideline: "Turn off screens 45 minutes prior. Massage soles of feet with warm sesame oil (Padabhyanga) and drink warm Golden Turmeric Milk with nutmeg to induce deep healing sleep before 10:30 PM.",
    category: "sleep"
  }
];

export const DAILY_TIPS = [
  {
    id: 1,
    category: "Digestion & Agni",
    quote: "When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need.",
    source: "Charaka Samhita",
    tip: "Never drink iced water during or right after meals. Cold water instantly solidifies food oils, freezes digestive enzymes, and douses your inner digestive fire (Jatharagni)."
  },
  {
    id: 2,
    category: "Seasonal Wisdom",
    quote: "He who adapts his diet to the rhythm of the seasons remains free from all physical disorders.",
    source: "Ashtanga Hridaya",
    tip: "In summer and autumn, pacify fiery Pitta with sweet pomegranate, fresh mint, coriander seed water, and cooling coconut water rather than spicy sour chutneys."
  },
  {
    id: 3,
    category: "Sleep & Mind",
    quote: "Sound sleep is one of the three great pillars of life (Trayopastambha).",
    source: "Sushruta Samhita",
    tip: "Rubbing warm sesame oil on your temples and the soles of your feet (Padabhyanga) for 5 minutes before bed pulls excess mental Vata downwards, inducing profound restorative sleep."
  },
  {
    id: 4,
    category: "Women's Health",
    quote: "Women are the origin of creation; protecting their reproductive vitality protects entire generations.",
    source: "Kashyapa Samhita",
    tip: "For painful menstrual cramps, drink warm Ajwain (carom seed) and organic jaggery tea twice daily during cycle days 1-3. It pacifies spasmodic Apana Vata naturally."
  },
  {
    id: 5,
    category: "Daily Ahara",
    quote: "Food taken in proper quantity confers longevity, complexion, happiness, and immunity.",
    source: "Charaka Samhita",
    tip: "The ideal meal volume: fill half your stomach with solid food, one quarter with liquid, and leave one quarter empty for the movement of Vata and digestive gases."
  },
  {
    id: 6,
    category: "Herbal Wisdom",
    quote: "Triphala is like a mother caring for her child's internal organs.",
    source: "Bhavaprakasha",
    tip: "Take 1/2 tsp Triphala with warm water before bed. It tones colon muscles, sweeps away cellular Ama, and strengthens vision without causing dependency."
  }
];
