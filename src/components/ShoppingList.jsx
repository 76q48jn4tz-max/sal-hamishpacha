import { useState, useEffect, useMemo } from 'react';
import { subscribeToItems, updateItem, deleteItem, clearDoneItems } from '../firebase';
import Header from './Header';
import ShoppingItem from './ShoppingItem';
import AddItemModal from './AddItemModal';
import ExportModal from './ExportModal';
import './ShoppingList.css';

export default function ShoppingList({ member, familyCode, onLogout }) {
  const [items,          setItems]          = useState([]);
  const [loading,        setLoading]        = useState(true);
  const [filter,         setFilter]         = useState(null);   // member id or null
  const [showAdd,        setShowAdd]        = useState(false);
  const [showExport,     setShowExport]     = useState(false);
  const [firestoreError, setFirestoreError] = useState(null);

  useEffect(() => {
    const unsub = subscribeToItems(
      familyCode,
      (data) => { setItems(data); setLoading(false); },
      (err)  => { setFirestoreError(err.message); setLoading(false); },
    );
    return unsub;
  }, [familyCode]);

  // Client-side filter by who added
  const visibleItems = useMemo(
    () => (filter ? items.filter((i) => i.addedBy?.id === filter) : items),
    [items, filter],
  );

  const pending = visibleItems.filter((i) => !i.done);
  const done    = visibleItems.filter((i) => i.done);
  const allDone = items.filter((i) => i.done);
  const progress = items.length > 0 ? (allDone.length / items.length) * 100 : 0;

  const handleToggle   = (item) =>
    updateItem(familyCode, item.id, { done: !item.done, updatedBy: member });

  const handleQty      = (item, qty) =>
    updateItem(familyCode, item.id, { quantity: qty, updatedBy: member });

  const handleNote     = (item, note) =>
    updateItem(familyCode, item.id, { note, updatedBy: member });

  const handleDelete   = (item) => deleteItem(familyCode, item.id);

  const handleClearDone = () => clearDoneItems(familyCode, items);

  return (
    <div className="sl-screen">
      <Header
        member={member}
        filter={filter}
        onFilterChange={setFilter}
        onLogout={onLogout}
        doneCount={allDone.length}
        totalCount={items.length}
        onClearDone={handleClearDone}
      />

      {/* ── Progress bar ── */}
      {items.length > 0 && (
        <div className="progress-wrap">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-label">
            {allDone.length}/{items.length} נקנו
            {progress === 100 && ' 🎉'}
          </span>
        </div>
      )}

      {/* ── Main list content ── */}
      <main className="sl-content">
        {loading && (
          <div className="sl-center">
            <div className="spinner" />
            <p className="sl-status-text">טוען...</p>
          </div>
        )}

        {firestoreError && (
          <div className="sl-center">
            <span style={{ fontSize: 48 }}>⚠️</span>
            <p className="sl-status-text">שגיאת Firebase</p>
            <p className="sl-error-detail">{firestoreError}</p>
          </div>
        )}

        {!loading && !firestoreError && items.length === 0 && (
          <div className="sl-center empty-state">
            <span className="empty-icon">🛒</span>
            <h2 className="empty-title">הסל ריק</h2>
            <p className="empty-sub">לחץ על + כדי להוסיף מוצרים לרשימה</p>
          </div>
        )}

        {!loading && !firestoreError && items.length > 0 && visibleItems.length === 0 && (
          <div className="sl-center">
            <span style={{ fontSize: 48 }}>🔍</span>
            <p className="sl-status-text">אין פריטים לבן משפחה זה</p>
          </div>
        )}

        {/* Pending items */}
        {pending.length > 0 && (
          <section className="items-section">
            {pending.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                currentMember={member}
                onToggleDone={handleToggle}
                onUpdateQuantity={handleQty}
                onUpdateNote={handleNote}
                onDelete={handleDelete}
              />
            ))}
          </section>
        )}

        {/* Done items */}
        {done.length > 0 && (
          <section className="items-section done-section">
            <div className="section-divider">
              <span className="divider-line" />
              <span className="divider-label">נקנה ✓</span>
              <span className="divider-line" />
            </div>
            {done.map((item) => (
              <ShoppingItem
                key={item.id}
                item={item}
                currentMember={member}
                onToggleDone={handleToggle}
                onUpdateQuantity={handleQty}
                onUpdateNote={handleNote}
                onDelete={handleDelete}
              />
            ))}
          </section>
        )}

        {/* Spacer so FAB doesn't cover last item */}
        <div style={{ height: 96 }} />
      </main>

      {/* ── Bottom action bar ── */}
      <div className="bottom-bar">
        {pending.length > 0 && (
          <button
            className="btn-shufersal"
            onClick={() => setShowExport(true)}
          >
            🛍️ שלח להזמנה בשופרסל
          </button>
        )}
        <button
          className="btn-fab"
          onClick={() => setShowAdd(true)}
          aria-label="הוסף מוצר"
        >
          +
        </button>
      </div>

      {showAdd && (
        <AddItemModal
          familyCode={familyCode}
          member={member}
          existingItems={items}
          onClose={() => setShowAdd(false)}
        />
      )}

      {showExport && (
        <ExportModal
          items={pending}
          onClose={() => setShowExport(false)}
        />
      )}
    </div>
  );
}
