// ──────────────────────────────────────────────
// Indian Food Nutrition Database & Lookup
// ──────────────────────────────────────────────

/**
 * Comprehensive Indian food nutrition database
 * Values are per standard serving
 * Sources: IFCT 2017, NIN India, USDA (cross-referenced)
 */
const INDIAN_FOOD_DB = {
  // ═══════════════ BREADS ═══════════════
  'roti': { calories: 120, protein: 3.5, carbs: 20, fat: 3.5, serving: '1 roti (40g)', category: 'Bread' },
  'chapati': { calories: 120, protein: 3.5, carbs: 20, fat: 3.5, serving: '1 chapati (40g)', category: 'Bread' },
  'naan': { calories: 260, protein: 8, carbs: 45, fat: 5, serving: '1 naan (90g)', category: 'Bread' },
  'garlic naan': { calories: 300, protein: 8, carbs: 46, fat: 9, serving: '1 naan (100g)', category: 'Bread' },
  'paratha': { calories: 260, protein: 5, carbs: 36, fat: 10, serving: '1 paratha (80g)', category: 'Bread' },
  'aloo paratha': { calories: 300, protein: 6, carbs: 40, fat: 13, serving: '1 paratha (100g)', category: 'Bread' },
  'gobi paratha': { calories: 270, protein: 6, carbs: 38, fat: 11, serving: '1 paratha (90g)', category: 'Bread' },
  'poori': { calories: 150, protein: 3, carbs: 18, fat: 8, serving: '1 poori (30g)', category: 'Bread' },
  'bhatura': { calories: 330, protein: 7, carbs: 40, fat: 16, serving: '1 bhatura (80g)', category: 'Bread' },
  'kulcha': { calories: 280, protein: 7, carbs: 44, fat: 8, serving: '1 kulcha (90g)', category: 'Bread' },
  'rumali roti': { calories: 100, protein: 3, carbs: 18, fat: 2, serving: '1 roti (35g)', category: 'Bread' },
  'missi roti': { calories: 140, protein: 5, carbs: 22, fat: 4, serving: '1 roti (50g)', category: 'Bread' },
  'thepla': { calories: 150, protein: 4, carbs: 22, fat: 5, serving: '1 thepla (45g)', category: 'Bread' },

  // ═══════════════ RICE ═══════════════
  'rice': { calories: 210, protein: 4, carbs: 46, fat: 0.5, serving: '1 bowl (150g cooked)', category: 'Rice' },
  'plain rice': { calories: 210, protein: 4, carbs: 46, fat: 0.5, serving: '1 bowl (150g cooked)', category: 'Rice' },
  'steamed rice': { calories: 210, protein: 4, carbs: 46, fat: 0.5, serving: '1 bowl (150g cooked)', category: 'Rice' },
  'jeera rice': { calories: 240, protein: 5, carbs: 46, fat: 4, serving: '1 bowl (160g)', category: 'Rice' },
  'biryani': { calories: 490, protein: 28, carbs: 52, fat: 18, serving: '1 plate (250g)', category: 'Rice' },
  'chicken biryani': { calories: 490, protein: 28, carbs: 52, fat: 18, serving: '1 plate (250g)', category: 'Rice' },
  'mutton biryani': { calories: 550, protein: 30, carbs: 50, fat: 22, serving: '1 plate (250g)', category: 'Rice' },
  'veg biryani': { calories: 380, protein: 10, carbs: 55, fat: 14, serving: '1 plate (250g)', category: 'Rice' },
  'pulao': { calories: 280, protein: 6, carbs: 48, fat: 8, serving: '1 bowl (180g)', category: 'Rice' },
  'veg pulao': { calories: 280, protein: 6, carbs: 48, fat: 8, serving: '1 bowl (180g)', category: 'Rice' },
  'lemon rice': { calories: 250, protein: 5, carbs: 45, fat: 6, serving: '1 bowl (170g)', category: 'Rice' },
  'curd rice': { calories: 230, protein: 7, carbs: 40, fat: 5, serving: '1 bowl (180g)', category: 'Rice' },
  'fried rice': { calories: 340, protein: 9, carbs: 50, fat: 12, serving: '1 plate (200g)', category: 'Rice' },
  'khichdi': { calories: 200, protein: 8, carbs: 35, fat: 4, serving: '1 bowl (180g)', category: 'Rice' },

  // ═══════════════ DAL & LENTILS ═══════════════
  'dal': { calories: 180, protein: 12, carbs: 28, fat: 4, serving: '1 bowl (200ml)', category: 'Dal' },
  'dal tadka': { calories: 200, protein: 12, carbs: 28, fat: 6, serving: '1 bowl (200ml)', category: 'Dal' },
  'dal fry': { calories: 200, protein: 12, carbs: 28, fat: 6, serving: '1 bowl (200ml)', category: 'Dal' },
  'dal makhani': { calories: 280, protein: 14, carbs: 30, fat: 12, serving: '1 bowl (200ml)', category: 'Dal' },
  'rajma': { calories: 250, protein: 14, carbs: 38, fat: 5, serving: '1 bowl (200ml)', category: 'Dal' },
  'rajma chawal': { calories: 420, protein: 16, carbs: 72, fat: 6, serving: '1 plate (350g)', category: 'Dal' },
  'chole': { calories: 270, protein: 14, carbs: 40, fat: 7, serving: '1 bowl (200ml)', category: 'Dal' },
  'chana masala': { calories: 270, protein: 14, carbs: 40, fat: 7, serving: '1 bowl (200ml)', category: 'Dal' },
  'sambar': { calories: 140, protein: 8, carbs: 22, fat: 3, serving: '1 bowl (200ml)', category: 'Dal' },
  'rasam': { calories: 60, protein: 2, carbs: 10, fat: 1.5, serving: '1 bowl (200ml)', category: 'Dal' },
  'kadhi': { calories: 160, protein: 6, carbs: 14, fat: 9, serving: '1 bowl (200ml)', category: 'Dal' },

  // ═══════════════ PANEER & VEG CURRIES ═══════════════
  'paneer butter masala': { calories: 400, protein: 18, carbs: 16, fat: 30, serving: '1 bowl (200g)', category: 'Curry' },
  'paneer tikka masala': { calories: 380, protein: 20, carbs: 14, fat: 28, serving: '1 bowl (200g)', category: 'Curry' },
  'paneer tikka': { calories: 320, protein: 18, carbs: 10, fat: 24, serving: '6 pieces (150g)', category: 'Starter' },
  'shahi paneer': { calories: 420, protein: 18, carbs: 18, fat: 32, serving: '1 bowl (200g)', category: 'Curry' },
  'palak paneer': { calories: 340, protein: 18, carbs: 12, fat: 24, serving: '1 bowl (200g)', category: 'Curry' },
  'paneer bhurji': { calories: 350, protein: 20, carbs: 8, fat: 26, serving: '1 bowl (180g)', category: 'Curry' },
  'matar paneer': { calories: 360, protein: 18, carbs: 16, fat: 26, serving: '1 bowl (200g)', category: 'Curry' },
  'kadai paneer': { calories: 370, protein: 18, carbs: 14, fat: 28, serving: '1 bowl (200g)', category: 'Curry' },
  'aloo gobi': { calories: 180, protein: 4, carbs: 22, fat: 9, serving: '1 bowl (200g)', category: 'Curry' },
  'aloo matar': { calories: 200, protein: 5, carbs: 28, fat: 8, serving: '1 bowl (200g)', category: 'Curry' },
  'bhindi masala': { calories: 150, protein: 3, carbs: 14, fat: 10, serving: '1 bowl (180g)', category: 'Curry' },
  'baingan bharta': { calories: 160, protein: 4, carbs: 16, fat: 9, serving: '1 bowl (200g)', category: 'Curry' },
  'mixed veg': { calories: 170, protein: 5, carbs: 20, fat: 8, serving: '1 bowl (200g)', category: 'Curry' },
  'malai kofta': { calories: 450, protein: 14, carbs: 28, fat: 32, serving: '1 bowl (200g)', category: 'Curry' },
  'dum aloo': { calories: 300, protein: 6, carbs: 35, fat: 16, serving: '1 bowl (200g)', category: 'Curry' },

  // ═══════════════ NON-VEG ═══════════════
  'butter chicken': { calories: 440, protein: 30, carbs: 14, fat: 28, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'chicken tikka': { calories: 250, protein: 30, carbs: 6, fat: 12, serving: '6 pieces (150g)', category: 'Non-Veg' },
  'chicken curry': { calories: 350, protein: 28, carbs: 10, fat: 22, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'tandoori chicken': { calories: 260, protein: 32, carbs: 4, fat: 14, serving: '2 pieces (200g)', category: 'Non-Veg' },
  'chicken korma': { calories: 420, protein: 28, carbs: 16, fat: 28, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'fish curry': { calories: 280, protein: 24, carbs: 10, fat: 16, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'fish fry': { calories: 300, protein: 26, carbs: 12, fat: 18, serving: '1 piece (150g)', category: 'Non-Veg' },
  'prawn curry': { calories: 250, protein: 22, carbs: 10, fat: 14, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'egg curry': { calories: 280, protein: 16, carbs: 10, fat: 20, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'mutton curry': { calories: 410, protein: 28, carbs: 8, fat: 30, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'mutton rogan josh': { calories: 430, protein: 30, carbs: 8, fat: 32, serving: '1 bowl (200g)', category: 'Non-Veg' },
  'keema': { calories: 350, protein: 24, carbs: 6, fat: 26, serving: '1 bowl (180g)', category: 'Non-Veg' },

  // ═══════════════ SOUTH INDIAN ═══════════════
  'dosa': { calories: 170, protein: 4, carbs: 28, fat: 5, serving: '1 dosa (80g)', category: 'South Indian' },
  'plain dosa': { calories: 170, protein: 4, carbs: 28, fat: 5, serving: '1 dosa (80g)', category: 'South Indian' },
  'masala dosa': { calories: 250, protein: 6, carbs: 30, fat: 12, serving: '1 dosa (120g)', category: 'South Indian' },
  'rava dosa': { calories: 220, protein: 5, carbs: 32, fat: 8, serving: '1 dosa (90g)', category: 'South Indian' },
  'idli': { calories: 80, protein: 3, carbs: 16, fat: 0.5, serving: '1 idli (40g)', category: 'South Indian' },
  'medu vada': { calories: 180, protein: 6, carbs: 18, fat: 10, serving: '1 vada (50g)', category: 'South Indian' },
  'uttapam': { calories: 200, protein: 5, carbs: 28, fat: 7, serving: '1 uttapam (100g)', category: 'South Indian' },
  'appam': { calories: 120, protein: 2, carbs: 22, fat: 3, serving: '1 appam (60g)', category: 'South Indian' },
  'upma': { calories: 200, protein: 5, carbs: 30, fat: 7, serving: '1 bowl (150g)', category: 'South Indian' },
  'pongal': { calories: 230, protein: 7, carbs: 35, fat: 7, serving: '1 bowl (180g)', category: 'South Indian' },

  // ═══════════════ SNACKS & STREET FOOD ═══════════════
  'samosa': { calories: 260, protein: 5, carbs: 28, fat: 14, serving: '1 samosa (80g)', category: 'Snack' },
  'pakora': { calories: 200, protein: 4, carbs: 18, fat: 13, serving: '5 pieces (80g)', category: 'Snack' },
  'onion pakora': { calories: 200, protein: 4, carbs: 18, fat: 13, serving: '5 pieces (80g)', category: 'Snack' },
  'vada pav': { calories: 310, protein: 7, carbs: 38, fat: 15, serving: '1 piece (120g)', category: 'Snack' },
  'pav bhaji': { calories: 400, protein: 10, carbs: 52, fat: 18, serving: '1 plate (250g)', category: 'Snack' },
  'aloo tikki': { calories: 200, protein: 4, carbs: 28, fat: 9, serving: '1 tikki (80g)', category: 'Snack' },
  'bhel puri': { calories: 200, protein: 5, carbs: 30, fat: 7, serving: '1 plate (100g)', category: 'Snack' },
  'sev puri': { calories: 220, protein: 4, carbs: 28, fat: 10, serving: '6 pieces (100g)', category: 'Snack' },
  'pani puri': { calories: 180, protein: 3, carbs: 30, fat: 6, serving: '6 pieces (80g)', category: 'Snack' },
  'chaat': { calories: 220, protein: 5, carbs: 32, fat: 8, serving: '1 plate (120g)', category: 'Snack' },
  'kachori': { calories: 280, protein: 5, carbs: 30, fat: 16, serving: '1 kachori (70g)', category: 'Snack' },
  'spring roll': { calories: 200, protein: 4, carbs: 24, fat: 10, serving: '2 rolls (80g)', category: 'Snack' },
  'momos': { calories: 250, protein: 10, carbs: 30, fat: 10, serving: '6 pieces (120g)', category: 'Snack' },

  // ═══════════════ SWEETS & DESSERTS ═══════════════
  'gulab jamun': { calories: 175, protein: 3, carbs: 28, fat: 6, serving: '2 pieces (60g)', category: 'Sweet' },
  'rasgulla': { calories: 140, protein: 4, carbs: 26, fat: 2, serving: '2 pieces (80g)', category: 'Sweet' },
  'jalebi': { calories: 300, protein: 2, carbs: 52, fat: 10, serving: '3 pieces (80g)', category: 'Sweet' },
  'ladoo': { calories: 180, protein: 3, carbs: 24, fat: 9, serving: '1 piece (40g)', category: 'Sweet' },
  'besan ladoo': { calories: 180, protein: 4, carbs: 22, fat: 10, serving: '1 piece (40g)', category: 'Sweet' },
  'barfi': { calories: 160, protein: 4, carbs: 22, fat: 7, serving: '1 piece (35g)', category: 'Sweet' },
  'kheer': { calories: 220, protein: 6, carbs: 34, fat: 7, serving: '1 bowl (150ml)', category: 'Sweet' },
  'halwa': { calories: 250, protein: 4, carbs: 34, fat: 12, serving: '1 bowl (100g)', category: 'Sweet' },
  'gajar halwa': { calories: 250, protein: 4, carbs: 34, fat: 12, serving: '1 bowl (100g)', category: 'Sweet' },
  'ras malai': { calories: 200, protein: 6, carbs: 28, fat: 8, serving: '2 pieces (80g)', category: 'Sweet' },
  'kulfi': { calories: 180, protein: 5, carbs: 22, fat: 8, serving: '1 stick (80g)', category: 'Sweet' },
  'payasam': { calories: 240, protein: 6, carbs: 38, fat: 8, serving: '1 bowl (150ml)', category: 'Sweet' },
  'sandesh': { calories: 140, protein: 5, carbs: 20, fat: 5, serving: '2 pieces (60g)', category: 'Sweet' },

  // ═══════════════ BEVERAGES ═══════════════
  'chai': { calories: 90, protein: 3, carbs: 12, fat: 3, serving: '1 cup (150ml)', category: 'Beverage' },
  'masala chai': { calories: 100, protein: 3, carbs: 14, fat: 3.5, serving: '1 cup (150ml)', category: 'Beverage' },
  'lassi': { calories: 180, protein: 6, carbs: 28, fat: 5, serving: '1 glass (250ml)', category: 'Beverage' },
  'sweet lassi': { calories: 200, protein: 6, carbs: 32, fat: 5, serving: '1 glass (250ml)', category: 'Beverage' },
  'mango lassi': { calories: 220, protein: 6, carbs: 36, fat: 5, serving: '1 glass (250ml)', category: 'Beverage' },
  'chaas': { calories: 50, protein: 2, carbs: 6, fat: 2, serving: '1 glass (250ml)', category: 'Beverage' },
  'buttermilk': { calories: 50, protein: 2, carbs: 6, fat: 2, serving: '1 glass (250ml)', category: 'Beverage' },
  'jaljeera': { calories: 30, protein: 0.5, carbs: 6, fat: 0.5, serving: '1 glass (250ml)', category: 'Beverage' },
  'nimbu pani': { calories: 45, protein: 0, carbs: 12, fat: 0, serving: '1 glass (250ml)', category: 'Beverage' },
  'thandai': { calories: 260, protein: 8, carbs: 32, fat: 12, serving: '1 glass (250ml)', category: 'Beverage' },

  // ═══════════════ BREAKFAST ═══════════════
  'poha': { calories: 180, protein: 4, carbs: 30, fat: 5, serving: '1 bowl (150g)', category: 'Breakfast' },
  'aloo poha': { calories: 200, protein: 4, carbs: 32, fat: 6, serving: '1 bowl (150g)', category: 'Breakfast' },
  'paratha with curd': { calories: 320, protein: 9, carbs: 40, fat: 14, serving: '1 paratha + curd', category: 'Breakfast' },
  'chole bhature': { calories: 600, protein: 18, carbs: 70, fat: 28, serving: '1 plate', category: 'Breakfast' },
  'misal pav': { calories: 400, protein: 14, carbs: 50, fat: 16, serving: '1 plate (250g)', category: 'Breakfast' },
};

// ──────────────────────────────────────────────
// Label Mapping: AI labels → Indian food DB keys
// Maps common model output labels to our database entries
// ──────────────────────────────────────────────
const LABEL_MAPPINGS = {
  // Direct Food-101 / ViT mappings
  'chicken curry': 'chicken curry',
  'butter chicken': 'butter chicken',
  'fried rice': 'fried rice',
  'spring rolls': 'spring roll',
  'spring roll': 'spring roll',
  'samosa': 'samosa',
  'ice cream': 'kulfi',
  'cup cakes': 'ladoo',
  'cupcakes': 'ladoo',
  'pancakes': 'dosa',
  'crepes': 'dosa',
  'spaghetti': 'naan',
  'pizza': 'naan',
  'bread': 'naan',
  'flatbread': 'roti',
  'dumplings': 'momos',
  'pot pie': 'samosa',
  'rice': 'rice',
  'soup': 'rasam',
  'steak': 'mutton curry',
  'grilled salmon': 'fish fry',
  'fish and chips': 'fish fry',
  'fried chicken': 'chicken tikka',
  'french toast': 'paratha',
  'omelette': 'egg curry',
  'eggs benedict': 'egg curry',
  'chocolate cake': 'gulab jamun',
  'cheesecake': 'barfi',
  'tiramisu': 'ras malai',
  'baklava': 'jalebi',
  'churros': 'jalebi',
  'donuts': 'gulab jamun',
  'donut': 'gulab jamun',
  'waffles': 'uttapam',
  'waffle': 'uttapam',
  'bibimbap': 'biryani',
  'paella': 'biryani',
  'risotto': 'khichdi',
  'pho': 'dal',
  'ramen': 'dal',
  'tacos': 'paratha',
  'burrito': 'roti',
  'sushi': 'idli',
  'gyoza': 'momos',
  'falafel': 'vada pav',
  'hummus': 'dal',
  'caesar salad': 'mixed veg',
  'greek salad': 'chaat',
  'macarons': 'sandesh',
  'creme brulee': 'kheer',
  'panna cotta': 'ras malai',
  'miso soup': 'rasam',
  'clam chowder': 'kadhi',
  'french onion soup': 'sambar',
  'hot dog': 'vada pav',
  'hamburger': 'vada pav',
  'club sandwich': 'pav bhaji',
  'nachos': 'pakora',
  'edamame': 'poha',
  'pad thai': 'fried rice',
  'garlic bread': 'garlic naan',
  'naan': 'naan',
  'chapati': 'chapati',
  'biryani': 'biryani',
  
  // ViT general labels that might appear
  'plate': 'rice',
  'menu': 'rice',
  'restaurant': 'biryani',
  'dining table': 'rice',
  'tray': 'rice',
  'bowl': 'dal',
};

/**
 * Look up nutrition for a detected food label
 * Uses fuzzy matching to find the best match in the Indian food DB
 * @param {string} label - The AI-detected food label
 * @returns {{ food: string, nutrition: object, serving: string, matched: boolean }}
 */
function lookupNutrition(label) {
  if (!label) return getFallbackNutrition();

  const normalized = label.toLowerCase().trim();

  // 1. Direct match in DB
  if (INDIAN_FOOD_DB[normalized]) {
    const entry = INDIAN_FOOD_DB[normalized];
    return {
      food: formatFoodName(normalized),
      nutrition: {
        calories: entry.calories,
        protein: entry.protein,
        carbs: entry.carbs,
        fat: entry.fat,
      },
      serving: entry.serving,
      category: entry.category,
      matched: true,
    };
  }

  // 2. Check label mappings
  if (LABEL_MAPPINGS[normalized]) {
    const mappedKey = LABEL_MAPPINGS[normalized];
    const entry = INDIAN_FOOD_DB[mappedKey];
    if (entry) {
      return {
        food: formatFoodName(mappedKey),
        nutrition: {
          calories: entry.calories,
          protein: entry.protein,
          carbs: entry.carbs,
          fat: entry.fat,
        },
        serving: entry.serving,
        category: entry.category,
        matched: true,
      };
    }
  }

  // 3. Partial / fuzzy match
  const fuzzyMatch = findFuzzyMatch(normalized);
  if (fuzzyMatch) {
    const entry = INDIAN_FOOD_DB[fuzzyMatch];
    return {
      food: formatFoodName(fuzzyMatch),
      nutrition: {
        calories: entry.calories,
        protein: entry.protein,
        carbs: entry.carbs,
        fat: entry.fat,
      },
      serving: entry.serving,
      category: entry.category,
      matched: true,
    };
  }

  // 4. Fallback
  return getFallbackNutrition(label);
}

/**
 * Simple fuzzy matching — checks if any DB key is contained in the label or vice versa
 */
function findFuzzyMatch(label) {
  const words = label.split(' ');

  // Check if label contains a DB key
  for (const key of Object.keys(INDIAN_FOOD_DB)) {
    if (label.includes(key)) return key;
    if (key.includes(label)) return key;
  }

  // Check individual words
  for (const word of words) {
    if (word.length < 3) continue;
    for (const key of Object.keys(INDIAN_FOOD_DB)) {
      if (key.includes(word) && word.length >= 4) return key;
    }
  }

  return null;
}

/**
 * Fallback nutrition estimate for unknown foods
 */
function getFallbackNutrition(label = 'Unknown Food') {
  return {
    food: formatFoodName(label),
    nutrition: {
      calories: 250,
      protein: 8,
      carbs: 35,
      fat: 10,
    },
    serving: '1 serving (estimated)',
    category: 'Unknown',
    matched: false,
  };
}

/**
 * Format food name — capitalize each word
 */
function formatFoodName(name) {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get all available food names (for reference)
 */
function getAllFoods() {
  return Object.keys(INDIAN_FOOD_DB).map(key => ({
    name: formatFoodName(key),
    ...INDIAN_FOOD_DB[key],
  }));
}

module.exports = { lookupNutrition, getAllFoods, INDIAN_FOOD_DB };
