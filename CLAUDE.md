# סל המשפחה — CLAUDE.md

Family shopping list app with real-time sync. Hebrew RTL, mobile-first.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite 5 |
| Database | Firebase Firestore (real-time) |
| Auth | Firebase Anonymous Auth |
| Styling | Plain CSS (no UI libraries), RTL Hebrew |
| Font | Heebo (Google Fonts) |
| Deployment | Vercel |

---

## Firebase Config

**Project:** `sal-hamishpacha`  
**Console:** https://console.firebase.google.com/project/sal-hamishpacha

Keys live in `.env` (gitignored). See `.env.example` for the variable names.  
The same keys are set as Environment Variables in Vercel.

**Firestore data path:** `families/123456/items/{itemId}`

**Security rules** are in `firestore.rules` — require anonymous auth to read/write.

---

## Family Members & App Access

| Member | ID | Color |
|---|---|---|
| בן | `ben` | `#FF6B6B` |
| מיה | `mia` | `#4ECDC4` |
| אליה | `elia` | `#45B7D1` |
| אמא | `ima` | `#96CEB4` |
| אבא | `aba` | `#FECA57` |

**Family code:** `123456` (hardcoded in `src/components/Login.jsx`)  
**Session storage:** `localStorage` key `sal_session`

---

## Project Structure

```
src/
├── App.jsx              Auth state, routes between Login ↔ ShoppingList
├── firebase.js          Firebase init + all Firestore helpers (add/update/delete/subscribe)
├── data/products.js     85+ products, 9 categories, FAMILY_MEMBERS array
└── components/
    ├── Login.jsx        Code entry → member picker → calls onLogin()
    ├── Header.jsx       Sticky gradient header, member filter chips, clear-done button
    ├── ShoppingList.jsx Main view: Firestore subscription, progress bar, FAB, modals
    ├── ShoppingItem.jsx Item card: check, emoji, name, who+when, qty +/−, delete
    ├── AddItemModal.jsx Bottom sheet: search + category tabs + product list
    └── ExportModal.jsx  Bottom sheet: formatted list preview + copy + open Shufersal
```

Each component has a matching `.css` file in the same folder.  
Global CSS variables, animations, and the Heebo font import are in `src/index.css`.

---

## Running Locally

```bash
npm install --cache /tmp/npm-cache   # workaround for npm cache permission issue on this machine
npm run dev                          # http://localhost:5173
```

> If port 5173 is taken, Vite auto-increments to 5174, etc.

---

## Deployment

**Platform:** Vercel  
**Trigger:** Push to `main` branch on GitHub auto-deploys.

To redeploy manually: Vercel Dashboard → Deployments → Redeploy.

If you change Firebase config, update Environment Variables in:  
Vercel → Project → Settings → Environment Variables → then Redeploy.

---

## How to Make Common Changes

### Change the family code
Edit the constant in `src/components/Login.jsx`:
```js
const FAMILY_CODE = '123456';
```

### Add a family member
Edit `FAMILY_MEMBERS` in `src/data/products.js`. Pick a unique `id`, `color`, and Hebrew `initials` (1-2 chars).

### Add products to the catalog
Edit `PRODUCTS` in `src/data/products.js`. Each product needs:
```js
{ id: 'unique_id', name: 'Hebrew name', emoji: '🥛', category: 'מקרר', unit: 'יחידה' }
```
Categories must match one of the 9 values in `CATEGORIES`.

### Change the app's color scheme
Edit CSS custom properties at the top of `src/index.css`:
```css
:root {
  --primary: #667eea;
  --primary-dark: #764ba2;
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```
The header and FAB use `--primary-gradient`. Member colors are per-member in `products.js`.

### Add a new category
1. Add to `CATEGORIES` array in `src/data/products.js`
2. Add a color entry to `CATEGORY_COLORS` in the same file
3. Tag products with the new category name

### Change Firestore security rules
Edit `firestore.rules`, then paste the contents into Firebase Console → Firestore → Rules → Publish.

---

## Key Implementation Notes

- **Real-time sync:** `subscribeToItems()` in `firebase.js` uses Firestore `onSnapshot` — any write by any family member instantly updates all open browsers.
- **No backend:** Everything runs client-side. Firebase handles auth + database.
- **Anonymous auth:** Users are signed in anonymously so Firestore rules can gate access. The family identity is managed by the `familyCode` + member selection, not Firebase user identity.
- **npm cache issue:** This machine has a permissions problem with the default npm cache. Always use `npm install --cache /tmp/npm-cache`.
- **RTL:** `direction: rtl` is set on `<html>` in `index.css`. CSS flexbox and logical properties adapt automatically. All text is Hebrew.
