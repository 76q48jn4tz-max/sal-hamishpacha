import { useState } from 'react';
import './ExportModal.css';

const SHUFERSAL_URL = 'https://www.shufersal.co.il';

function buildListText(items) {
  const grouped = {};
  items.forEach((item) => {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  });

  const sections = Object.entries(grouped).map(([cat, products]) => {
    const rows = products
      .map((p) => `  ${p.emoji} ${p.name} × ${p.quantity} ${p.unit}`)
      .join('\n');
    return `📂 ${cat}\n${rows}`;
  });

  return [
    '🛒 סל המשפחה – רשימת קניות',
    '─'.repeat(28),
    '',
    ...sections,
    '',
    '─'.repeat(28),
    `סה"כ: ${items.length} פריטים`,
  ].join('\n');
}

export default function ExportModal({ items, onClose }) {
  const [copied, setCopied] = useState(false);

  const listText = buildListText(items);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(listText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: select the textarea
      const el = document.getElementById('export-text');
      if (el) { el.select(); document.execCommand('copy'); }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShufersal = () => {
    window.open(SHUFERSAL_URL, '_blank', 'noopener,noreferrer');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-sheet export-sheet" role="dialog" aria-modal="true" aria-label="הזמנה בשופרסל">
        <div className="modal-handle" />

        <div className="modal-header">
          <h2 className="modal-title">🛍️ הזמנה בשופרסל</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="סגור">✕</button>
        </div>

        <p className="export-instructions">
          העתק את הרשימה, לאחר מכן פתח את שופרסל והזן את המוצרים.
        </p>

        <div className="export-list-wrap">
          <textarea
            id="export-text"
            className="export-textarea"
            value={listText}
            readOnly
            dir="rtl"
          />
        </div>

        <div className="export-actions">
          <button
            className={`btn-copy-list${copied ? ' copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? '✓ הועתק!' : '📋 העתק רשימה'}
          </button>
          <button className="btn-open-shufersal" onClick={handleShufersal}>
            🛒 פתח שופרסל
          </button>
        </div>
      </div>
    </div>
  );
}
