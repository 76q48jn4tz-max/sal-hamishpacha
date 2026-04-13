export const FAMILY_MEMBERS = [
  { id: 'ben',  name: 'בן',   color: '#FF6B6B', initials: 'ב'  },
  { id: 'mia',  name: 'מיה',  color: '#4ECDC4', initials: 'מ'  },
  { id: 'elia', name: 'אליה', color: '#45B7D1', initials: 'אל' },
  { id: 'ima',  name: 'אמא',  color: '#96CEB4', initials: 'אמ' },
  { id: 'aba',  name: 'אבא',  color: '#FECA57', initials: 'אב' },
];

export const CATEGORIES = [
  { id: 'fridge',   name: 'מקרר',         emoji: '🥛' },
  { id: 'bakery',   name: 'מאפה',          emoji: '🍞' },
  { id: 'produce',  name: 'ירקות ופירות', emoji: '🥦' },
  { id: 'meat',     name: 'בשר ודגים',    emoji: '🥩' },
  { id: 'pantry',   name: 'מזווה',         emoji: '🫙' },
  { id: 'snacks',   name: 'חטיפים',        emoji: '🍿' },
  { id: 'drinks',   name: 'משקאות',        emoji: '🥤' },
  { id: 'cleaning', name: 'ניקיון',        emoji: '🧹' },
  { id: 'hygiene',  name: 'היגיינה',       emoji: '🧴' },
];

export const CATEGORY_COLORS = {
  'מקרר':          { bg: '#EBF8FF', text: '#2B6CB0' },
  'מאפה':           { bg: '#FFFFF0', text: '#744210' },
  'ירקות ופירות': { bg: '#F0FFF4', text: '#276749' },
  'בשר ודגים':    { bg: '#FFF5F5', text: '#9B2C2C' },
  'מזווה':          { bg: '#FAF5FF', text: '#553C9A' },
  'חטיפים':         { bg: '#FFFAF0', text: '#7B341E' },
  'משקאות':         { bg: '#EBF8FF', text: '#2C5282' },
  'ניקיון':         { bg: '#E6FFFA', text: '#234E52' },
  'היגיינה':        { bg: '#FFF0F6', text: '#97266D' },
};

export const PRODUCTS = [
  // ── מקרר ──────────────────────────────────────────────────────
  { id: 'milk',           name: 'חלב תנובה 3%',      emoji: '🥛', category: 'מקרר',         unit: 'ליטר'   },
  { id: 'white_cheese',   name: 'גבינה לבנה 5%',     emoji: '🧀', category: 'מקרר',         unit: 'גרם'    },
  { id: 'yogurt',         name: 'יוגורט תנובה',      emoji: '🥛', category: 'מקרר',         unit: 'יחידה'  },
  { id: 'butter',         name: 'חמאה',              emoji: '🧈', category: 'מקרר',         unit: 'גרם'    },
  { id: 'eggs',           name: 'ביצים',             emoji: '🥚', category: 'מקרר',         unit: 'יחידה'  },
  { id: 'yellow_cheese',  name: 'גבינה צהובה',       emoji: '🧀', category: 'מקרר',         unit: 'גרם'    },
  { id: 'sour_cream',     name: 'שמנת חמוצה',        emoji: '🥣', category: 'מקרר',         unit: 'גרם'    },
  { id: 'leben',          name: 'לבן',               emoji: '🥛', category: 'מקרר',         unit: 'יחידה'  },
  { id: 'cottage',        name: "קוטג'",             emoji: '🥛', category: 'מקרר',         unit: 'גרם'    },
  { id: 'chocolate_milk', name: 'שוקו',              emoji: '🍫', category: 'מקרר',         unit: 'יחידה'  },
  { id: 'cooking_cream',  name: 'שמנת לבישול',       emoji: '🥛', category: 'מקרר',         unit: 'מ"ל'    },
  { id: 'labaneh',        name: 'לבנה',              emoji: '🫙', category: 'מקרר',         unit: 'גרם'    },

  // ── מאפה ──────────────────────────────────────────────────────
  { id: 'white_bread',    name: 'לחם אחיד',          emoji: '🍞', category: 'מאפה',          unit: 'יחידה'  },
  { id: 'rye_bread',      name: 'לחם שיפון',         emoji: '🍞', category: 'מאפה',          unit: 'יחידה'  },
  { id: 'challah',        name: 'חלה',               emoji: '🥖', category: 'מאפה',          unit: 'יחידה'  },
  { id: 'pita',           name: 'פיתות',             emoji: '🫓', category: 'מאפה',          unit: 'שקית'   },
  { id: 'bagel',          name: 'בייגלה',            emoji: '🥨', category: 'מאפה',          unit: 'שקית'   },
  { id: 'croissant',      name: 'קרואסון',           emoji: '🥐', category: 'מאפה',          unit: 'יחידה'  },
  { id: 'toast',          name: 'לחם טוסט',          emoji: '🍞', category: 'מאפה',          unit: 'יחידה'  },

  // ── ירקות ופירות ──────────────────────────────────────────────
  { id: 'tomato',         name: 'עגבנייה',           emoji: '🍅', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'cucumber',       name: 'מלפפון',            emoji: '🥒', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'onion',          name: 'בצל',               emoji: '🧅', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'potato',         name: 'תפוח אדמה',         emoji: '🥔', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'carrot',         name: 'גזר',               emoji: '🥕', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'lettuce',        name: 'חסה',               emoji: '🥬', category: 'ירקות ופירות', unit: 'יחידה'  },
  { id: 'pepper',         name: 'פלפל',              emoji: '🫑', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'apple',          name: 'תפוח עץ',           emoji: '🍎', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'banana',         name: 'בננה',              emoji: '🍌', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'avocado',        name: 'אבוקדו',            emoji: '🥑', category: 'ירקות ופירות', unit: 'יחידה'  },
  { id: 'lemon',          name: 'לימון',             emoji: '🍋', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'strawberry',     name: 'תות שדה',           emoji: '🍓', category: 'ירקות ופירות', unit: 'גרם'    },
  { id: 'garlic',         name: 'שום',               emoji: '🧄', category: 'ירקות ופירות', unit: 'ראש'    },
  { id: 'broccoli',       name: 'ברוקולי',           emoji: '🥦', category: 'ירקות ופירות', unit: 'יחידה'  },
  { id: 'zucchini',       name: 'קישוא',             emoji: '🥒', category: 'ירקות ופירות', unit: 'ק"ג'    },
  { id: 'mango',          name: 'מנגו',              emoji: '🥭', category: 'ירקות ופירות', unit: 'יחידה'  },
  { id: 'watermelon',     name: 'אבטיח',             emoji: '🍉', category: 'ירקות ופירות', unit: 'יחידה'  },

  // ── בשר ודגים ─────────────────────────────────────────────────
  { id: 'chicken_breast', name: 'חזה עוף',           emoji: '🍗', category: 'בשר ודגים',    unit: 'ק"ג'    },
  { id: 'schnitzel',      name: 'שניצל עוף',         emoji: '🍗', category: 'בשר ודגים',    unit: 'ק"ג'    },
  { id: 'ground_meat',    name: 'בשר טחון',          emoji: '🥩', category: 'בשר ודגים',    unit: 'ק"ג'    },
  { id: 'pargiyot',       name: 'פרגיות',            emoji: '🍗', category: 'בשר ודגים',    unit: 'ק"ג'    },
  { id: 'salmon',         name: 'פילה סלמון',        emoji: '🐟', category: 'בשר ודגים',    unit: 'גרם'    },
  { id: 'tuna',           name: 'טונה שימורים',      emoji: '🐟', category: 'בשר ודגים',    unit: 'יחידה'  },
  { id: 'sausage',        name: 'נקניקיות',          emoji: '🌭', category: 'בשר ודגים',    unit: 'חבילה'  },
  { id: 'beef_steak',     name: 'סטייק בקר',         emoji: '🥩', category: 'בשר ודגים',    unit: 'ק"ג'    },

  // ── מזווה ─────────────────────────────────────────────────────
  { id: 'rice',           name: 'אורז',              emoji: '🍚', category: 'מזווה',         unit: 'ק"ג'    },
  { id: 'pasta',          name: 'פסטה אסם',          emoji: '🍝', category: 'מזווה',         unit: 'חבילה'  },
  { id: 'olive_oil',      name: 'שמן זית',           emoji: '🫒', category: 'מזווה',         unit: 'בקבוק'  },
  { id: 'sunflower_oil',  name: 'שמן חמניות',        emoji: '🌻', category: 'מזווה',         unit: 'בקבוק'  },
  { id: 'flour',          name: 'קמח',               emoji: '🌾', category: 'מזווה',         unit: 'ק"ג'    },
  { id: 'sugar',          name: 'סוכר',              emoji: '🍬', category: 'מזווה',         unit: 'ק"ג'    },
  { id: 'salt',           name: 'מלח',               emoji: '🧂', category: 'מזווה',         unit: 'יחידה'  },
  { id: 'tomato_paste',   name: 'רסק עגבניות',       emoji: '🍅', category: 'מזווה',         unit: 'קופסה'  },
  { id: 'corn_can',       name: 'תירס שימורים',      emoji: '🌽', category: 'מזווה',         unit: 'קופסה'  },
  { id: 'chocolate',      name: 'שוקולד פרה',        emoji: '🍫', category: 'מזווה',         unit: 'יחידה'  },
  { id: 'honey',          name: 'דבש',               emoji: '🍯', category: 'מזווה',         unit: 'יחידה'  },
  { id: 'ketchup',        name: 'קטשופ אסם',         emoji: '🍅', category: 'מזווה',         unit: 'בקבוק'  },
  { id: 'tehina',         name: 'טחינה',             emoji: '🫙', category: 'מזווה',         unit: 'יחידה'  },
  { id: 'lentils',        name: 'עדשים',             emoji: '🫘', category: 'מזווה',         unit: 'ק"ג'    },
  { id: 'chickpeas',      name: 'חומוס שימורים',     emoji: '🫘', category: 'מזווה',         unit: 'קופסה'  },

  // ── חטיפים ────────────────────────────────────────────────────
  { id: 'bissli',         name: 'ביסלי',             emoji: '🍿', category: 'חטיפים',        unit: 'שקית'   },
  { id: 'bamba',          name: 'במבה',              emoji: '🥜', category: 'חטיפים',        unit: 'שקית'   },
  { id: 'chips',          name: "צ'יפס",             emoji: '🥔', category: 'חטיפים',        unit: 'שקית'   },
  { id: 'pringles',       name: 'פרינגלס',           emoji: '🥔', category: 'חטיפים',        unit: 'יחידה'  },
  { id: 'oreo',           name: 'אוראו',             emoji: '🍪', category: 'חטיפים',        unit: 'יחידה'  },
  { id: 'pesek_zman',     name: 'פסק זמן',           emoji: '🍫', category: 'חטיפים',        unit: 'יחידה'  },
  { id: 'crackers',       name: 'קרקרים',            emoji: '🍘', category: 'חטיפים',        unit: 'יחידה'  },
  { id: 'nuts',           name: 'אגוזים מעורבים',    emoji: '🥜', category: 'חטיפים',        unit: 'גרם'    },

  // ── משקאות ────────────────────────────────────────────────────
  { id: 'orange_juice',   name: 'מיץ תפוזים',        emoji: '🍊', category: 'משקאות',        unit: 'בקבוק'  },
  { id: 'cola',           name: 'קוקה קולה',         emoji: '🥤', category: 'משקאות',        unit: 'בקבוק'  },
  { id: 'water',          name: 'מים מינרלים',       emoji: '💧', category: 'משקאות',        unit: 'בקבוק'  },
  { id: 'goldstar',       name: 'בירה גולדסטאר',     emoji: '🍺', category: 'משקאות',        unit: 'שישייה' },
  { id: 'sprite',         name: 'ספרייט',            emoji: '🥤', category: 'משקאות',        unit: 'בקבוק'  },
  { id: 'apple_juice',    name: 'מיץ תפוחים',        emoji: '🍎', category: 'משקאות',        unit: 'בקבוק'  },
  { id: 'coffee_inst',    name: 'קפה נס',            emoji: '☕', category: 'משקאות',        unit: 'יחידה'  },
  { id: 'tea',            name: 'תה',                emoji: '🍵', category: 'משקאות',        unit: 'יחידה'  },
  { id: 'soda_water',     name: 'סודה',              emoji: '🫧', category: 'משקאות',        unit: 'בקבוק'  },

  // ── ניקיון ────────────────────────────────────────────────────
  { id: 'dish_soap',      name: 'סבון כלים',         emoji: '🧴', category: 'ניקיון',        unit: 'יחידה'  },
  { id: 'toilet_paper',   name: 'נייר טואלט',        emoji: '🧻', category: 'ניקיון',        unit: 'אריזה'  },
  { id: 'paper_towels',   name: 'מגבות נייר',        emoji: '🧻', category: 'ניקיון',        unit: 'אריזה'  },
  { id: 'trash_bags',     name: 'שקיות זבל',         emoji: '🗑️', category: 'ניקיון',        unit: 'אריזה'  },
  { id: 'floor_cleaner',  name: 'נוזל לרצפה',        emoji: '🧹', category: 'ניקיון',        unit: 'יחידה'  },
  { id: 'bleach',         name: 'אקונומיקה',         emoji: '🧴', category: 'ניקיון',        unit: 'יחידה'  },
  { id: 'laundry_pods',   name: 'כמוסות כביסה',      emoji: '🫧', category: 'ניקיון',        unit: 'יחידה'  },
  { id: 'fabric_soft',    name: 'מרכך כביסה',        emoji: '👕', category: 'ניקיון',        unit: 'יחידה'  },

  // ── היגיינה ───────────────────────────────────────────────────
  { id: 'shampoo',        name: 'שמפו',              emoji: '🧴', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'body_soap',      name: 'ג\'ל רחצה',         emoji: '🧼', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'toothpaste',     name: 'משחת שיניים',       emoji: '🦷', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'deodorant',      name: 'דאודורנט',          emoji: '🧴', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'toothbrush',     name: 'מברשת שיניים',      emoji: '🪥', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'handwash',       name: 'סבון ידיים',        emoji: '🧼', category: 'היגיינה',       unit: 'יחידה'  },
  { id: 'razor',          name: 'סכין גילוח',        emoji: '🪒', category: 'היגיינה',       unit: 'יחידה'  },
];
