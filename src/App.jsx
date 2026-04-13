import { useState, useEffect } from 'react';
import { auth, signInAnon, isConfigured } from './firebase';
import Login from './components/Login';
import ShoppingList from './components/ShoppingList';
import './App.css';

export default function App() {
  const [member, setMember]           = useState(null);
  const [familyCode, setFamilyCode]   = useState(null);
  const [authReady, setAuthReady]     = useState(false);
  const [configError, setConfigError] = useState(false);

  useEffect(() => {
    if (!isConfigured()) {
      setConfigError(true);
      setAuthReady(true);
      return;
    }

    // Restore saved session from localStorage
    try {
      const saved = localStorage.getItem('sal_session');
      if (saved) {
        const { member: m, familyCode: fc } = JSON.parse(saved);
        if (m && fc) {
          setMember(m);
          setFamilyCode(fc);
        }
      }
    } catch { /* ignore */ }

    // Sign in anonymously so Firestore rules can allow access
    signInAnon()
      .catch((err) => console.error('Anonymous auth failed:', err))
      .finally(() => setAuthReady(true));
  }, []);

  const handleLogin = (selectedMember, code) => {
    localStorage.setItem(
      'sal_session',
      JSON.stringify({ member: selectedMember, familyCode: code }),
    );
    setMember(selectedMember);
    setFamilyCode(code);
  };

  const handleLogout = () => {
    localStorage.removeItem('sal_session');
    setMember(null);
    setFamilyCode(null);
  };

  if (!authReady) {
    return (
      <div className="app-boot">
        <div className="boot-icon">🛒</div>
        <div className="spinner" />
      </div>
    );
  }

  if (configError) {
    return (
      <div className="app-boot config-error">
        <div className="boot-icon">⚠️</div>
        <h2>נדרשת הגדרת Firebase</h2>
        <p>העתק את <code>.env.example</code> לקובץ <code>.env</code> ומלא את פרטי Firebase שלך.</p>
        <p className="hint">ראה את ה-README להוראות מפורטות.</p>
      </div>
    );
  }

  if (!member || !familyCode) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <ShoppingList
      member={member}
      familyCode={familyCode}
      onLogout={handleLogout}
    />
  );
}
