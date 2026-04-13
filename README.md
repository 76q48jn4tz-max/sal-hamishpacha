# 🛒 סל המשפחה

רשימת קניות משפחתית בזמן אמת.

---

## דרישות מוקדמות

- [Node.js](https://nodejs.org) גרסה 18 ומעלה
- חשבון [Firebase](https://firebase.google.com) (חינמי)

---

## שלב 1 — הגדרת Firebase

### 1.1 צור פרוייקט חדש
1. היכנס ל-[Firebase Console](https://console.firebase.google.com)
2. לחץ **"Add project"** → שם: `sal-hamishpacha` → לחץ **Continue**
3. ניתן לכבות Google Analytics → לחץ **Create project**

### 1.2 הוסף Web App
1. בלוח הבקרה לחץ על **`</>`** (Web)
2. שם האפליקציה: `sal-hamishpacha` → לחץ **Register app**
3. **העתק את ה-`firebaseConfig`** — תזדקק לו בשלב הבא
4. לחץ **Continue to console**

### 1.3 הפעל Firestore
1. בתפריט הצדדי: **Build → Firestore Database**
2. לחץ **Create database**
3. בחר **"Start in test mode"** (נשנה לאחר מכן)
4. בחר אזור (לדוגמה: `europe-west1`) → לחץ **Enable**

### 1.4 הפעל Anonymous Authentication
1. בתפריט: **Build → Authentication → Sign-in method**
2. לחץ על **Anonymous** → הפעל → שמור

### 1.5 הגדר Firestore Security Rules
1. ב-Firestore: לחץ על **Rules**
2. החלף את הכל בתוכן קובץ `firestore.rules` מהפרוייקט
3. לחץ **Publish**

---

## שלב 2 — הגדרת משתני סביבה

```bash
# בתיקיית הפרוייקט
cp .env.example .env
```

פתח את `.env` ומלא את הערכים מה-`firebaseConfig` שהעתקת:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=sal-hamishpacha.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=sal-hamishpacha
VITE_FIREBASE_STORAGE_BUCKET=sal-hamishpacha.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123...
```

---

## שלב 3 — הרצה מקומית

```bash
# התקן חבילות
npm install

# הפעל שרת פיתוח
npm run dev
```

פתח דפדפן בכתובת: **http://localhost:5173**

קוד המשפחה לכניסה: **`123456`**

---

## שלב 4 — פריסה ב-Vercel (חינמי)

### אפשרות א' — דרך GitHub (מומלץ)

1. דחוף את הקוד ל-GitHub repo חדש
2. היכנס ל-[vercel.com](https://vercel.com) ← **"Add New Project"**
3. בחר את ה-repo שלך → לחץ **Import**
4. בחלק **Environment Variables** הוסף את כל 6 המשתנים מהקובץ `.env`
5. לחץ **Deploy** ✅

### אפשרות ב' — דרך CLI

```bash
# התקן Vercel CLI
npm install -g vercel

# פרוס
vercel

# הוסף משתני סביבה ב-Vercel Dashboard:
# Settings → Environment Variables → הוסף את כל הערכים מ-.env
```

---

## מבנה הפרוייקט

```
src/
├── App.jsx              # ניהול auth, מעבר בין מסכים
├── firebase.js          # אתחול Firebase + helpers
├── data/products.js     # 85+ מוצרים + בני משפחה
└── components/
    ├── Login.jsx        # קוד משפחה + בחירת חבר
    ├── Header.jsx       # כותרת + פילטר לפי בן משפחה
    ├── ShoppingList.jsx # רשימה ראשית + real-time sync
    ├── ShoppingItem.jsx # כרטיס מוצר בודד
    ├── AddItemModal.jsx # הוספה מהקטלוג
    └── ExportModal.jsx  # ייצוא לשופרסל
```

---

## נתוני גישה

| | ערך |
|---|---|
| קוד משפחה | `123456` |
| בני משפחה | בן, מיה, אליה, אמא, אבא |
