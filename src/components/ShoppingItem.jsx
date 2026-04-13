import { useState, useRef, useEffect } from 'react';
import { CATEGORY_COLORS } from '../data/products';
import './ShoppingItem.css';

function relativeTime(ts) {
  if (!ts) return '';
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  const diff  = Date.now() - date.getTime();
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  if (mins  < 1)  return 'עכשיו';
  if (mins  < 60) return `לפני ${mins} דק'`;
  if (hours < 24) return `לפני ${hours} שע'`;
  return date.toLocaleDateString('he-IL', { day: 'numeric', month: 'short' });
}

export default function ShoppingItem({
  item,
  onToggleDone,
  onUpdateQuantity,
  onUpdateNote,
  onDelete,
}) {
  const [removing,     setRemoving]     = useState(false);
  const [editingNote,  setEditingNote]  = useState(false);
  const [noteText,     setNoteText]     = useState(item.note ?? '');
  const noteInputRef = useRef(null);

  // Keep local note text in sync when Firestore pushes an update
  useEffect(() => {
    if (!editingNote) setNoteText(item.note ?? '');
  }, [item.note, editingNote]);

  const saveNote = () => {
    const trimmed = noteText.trim();
    if (trimmed !== (item.note ?? '').trim()) {
      onUpdateNote(item, trimmed);
    }
    setEditingNote(false);
  };

  const handleNoteKeyDown = (e) => {
    if (e.key === 'Enter')  { e.preventDefault(); saveNote(); }
    if (e.key === 'Escape') { setNoteText(item.note ?? ''); setEditingNote(false); }
  };

  const startEditingNote = () => {
    if (item.done) return;
    setEditingNote(true);
    setTimeout(() => noteInputRef.current?.focus(), 30);
  };

  const catColors = CATEGORY_COLORS[item.category] ?? { bg: '#f7fafc', text: '#4a5568' };

  const handleDelete = async () => {
    setRemoving(true);
    // Let the CSS transition play, then actually delete
    setTimeout(() => onDelete(item), 280);
  };

  const handleMinus = () => {
    if (item.quantity > 1) onUpdateQuantity(item, item.quantity - 1);
  };

  const handlePlus = () => onUpdateQuantity(item, item.quantity + 1);

  return (
    <div
      className={[
        'shopping-item',
        item.done   ? 'item-done'    : '',
        removing    ? 'item-removing' : '',
      ].join(' ')}
    >
      {/* Check button */}
      <button
        className={`check-btn${item.done ? ' checked' : ''}`}
        onClick={() => onToggleDone(item)}
        aria-label={item.done ? 'סמן כלא נקנה' : 'סמן כנקנה'}
      >
        <span className="check-ring">
          {item.done && <span className="check-tick">✓</span>}
        </span>
      </button>

      {/* Emoji */}
      <span className="item-emoji" aria-hidden="true">{item.emoji}</span>

      {/* Info */}
      <div className="item-info">
        <span className="item-name">{item.name}</span>

        {/* ── Note ── */}
        {editingNote ? (
          <input
            ref={noteInputRef}
            className="note-input"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onBlur={saveNote}
            onKeyDown={handleNoteKeyDown}
            placeholder="הוסף הערה..."
            maxLength={80}
            dir="rtl"
          />
        ) : (
          <div className="note-area" onClick={startEditingNote}>
            {item.note
              ? <span className="note-text">💬 {item.note}</span>
              : !item.done && <span className="note-add-hint">+ הערה</span>
            }
          </div>
        )}

        <div className="item-meta">
          <span
            className="item-cat-badge"
            style={{ background: catColors.bg, color: catColors.text }}
          >
            {item.category}
          </span>
          {item.updatedBy && (
            <span className="item-who">
              <span
                className="mini-avatar"
                style={{ background: item.updatedBy.color }}
              >
                {item.updatedBy.initials}
              </span>
              {item.updatedBy.name}
              {item.updatedAt && (
                <span className="item-time">
                  · {relativeTime(item.updatedAt)}
                </span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Quantity + Delete */}
      <div className="item-right-controls">
        {!item.done && (
          <div className="qty-control">
            <button
              className="qty-btn minus"
              onClick={handleMinus}
              disabled={item.quantity <= 1}
              aria-label="הפחת כמות"
            >
              −
            </button>
            <span className="qty-value">
              {item.quantity}
              <span className="qty-unit"> {item.unit}</span>
            </span>
            <button
              className="qty-btn plus"
              onClick={handlePlus}
              aria-label="הוסף כמות"
            >
              +
            </button>
          </div>
        )}
        {item.done && (
          <span className="done-qty">
            {item.quantity} {item.unit}
          </span>
        )}
        <button
          className="delete-btn"
          onClick={handleDelete}
          aria-label="מחק מוצר"
        >
          🗑
        </button>
      </div>
    </div>
  );
}
