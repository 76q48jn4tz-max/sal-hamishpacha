import { useState } from 'react';
import { FAMILY_MEMBERS } from '../data/products';
import './Login.css';

const FAMILY_CODE = '123456';

export default function Login({ onLogin }) {
  const [step, setStep]     = useState('code'); // 'code' | 'member'
  const [code, setCode]     = useState('');
  const [error, setError]   = useState('');
  const [shaking, setShake] = useState(false);

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    if (code === FAMILY_CODE) {
      setStep('member');
      setError('');
    } else {
      setError('קוד שגוי. נסה שנית.');
      setShake(true);
      setCode('');
      setTimeout(() => setShake(false), 450);
    }
  };

  const handleCodeChange = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(v);
    if (error) setError('');
  };

  return (
    <div className="login-screen">
      <div className="login-bubbles" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`bubble bubble-${i + 1}`} />
        ))}
      </div>

      <div className="login-card">
        <div className="login-hero">
          <span className="login-cart-icon">🛒</span>
        </div>
        <h1 className="login-title">סל המשפחה</h1>

        {step === 'code' ? (
          <>
            <p className="login-sub">הכנס את קוד המשפחה</p>
            <form onSubmit={handleCodeSubmit} className="code-form">
              <input
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                value={code}
                onChange={handleCodeChange}
                placeholder="• • • • • •"
                className={`code-input${shaking ? ' shake' : ''}`}
                autoFocus
                aria-label="קוד משפחה"
              />
              {error && <p className="login-error" role="alert">{error}</p>}
              <button
                type="submit"
                className="btn-join"
                disabled={code.length !== 6}
              >
                כניסה →
              </button>
            </form>
          </>
        ) : (
          <>
            <p className="login-sub">מי קונה היום?</p>
            <div className="member-grid">
              {FAMILY_MEMBERS.map((m) => (
                <button
                  key={m.id}
                  className="member-btn"
                  onClick={() => onLogin(m, code)}
                  style={{ '--mc': m.color }}
                >
                  <span
                    className="member-avatar"
                    style={{ background: m.color }}
                  >
                    {m.initials}
                  </span>
                  <span className="member-name">{m.name}</span>
                </button>
              ))}
            </div>
            <button className="btn-back" onClick={() => setStep('code')}>
              ← חזור
            </button>
          </>
        )}
      </div>
    </div>
  );
}
