import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  query,
  orderBy,
} from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isConfigured = () =>
  Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);
export const db  = getFirestore(app);
export const auth = getAuth(app);

export const signInAnon = () => signInAnonymously(auth);

// ── Firestore helpers ────────────────────────────────────────────

const itemsCol = (familyCode) =>
  collection(db, 'families', familyCode, 'items');

export const addItem = (familyCode, item) =>
  addDoc(itemsCol(familyCode), {
    ...item,
    addedAt:   serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

export const updateItem = (familyCode, itemId, updates) =>
  updateDoc(doc(db, 'families', familyCode, 'items', itemId), {
    ...updates,
    updatedAt: serverTimestamp(),
  });

export const deleteItem = (familyCode, itemId) =>
  deleteDoc(doc(db, 'families', familyCode, 'items', itemId));

export const clearDoneItems = async (familyCode, items) => {
  const batch = writeBatch(db);
  items
    .filter((i) => i.done)
    .forEach((i) => batch.delete(doc(db, 'families', familyCode, 'items', i.id)));
  return batch.commit();
};

export const subscribeToItems = (familyCode, onData, onError) =>
  onSnapshot(
    query(itemsCol(familyCode), orderBy('addedAt', 'asc')),
    (snap) =>
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError ?? ((err) => console.error('Firestore:', err)),
  );
