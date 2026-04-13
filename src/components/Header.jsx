import { FAMILY_MEMBERS } from '../data/products';
import './Header.css';

export default function Header({
  member,
  filter,
  onFilterChange,
  onLogout,
  doneCount,
  totalCount,
  onClearDone,
}) {
  return (
    <header className="app-header">
      <div className="header-top">
        <div className="header-brand">
          <span className="header-icon" aria-hidden="true">🛒</span>
          <h1 className="header-title">סל המשפחה</h1>
        </div>

        <div className="header-right-actions">
          {doneCount > 0 && (
            <button
              className="btn-clear-done"
              onClick={onClearDone}
              title="מחק פריטים שנקנו"
            >
              🗑 הכל נקנה
            </button>
          )}
          <button
            className="current-user-btn"
            onClick={onLogout}
            title={`מחובר כ-${member.name} · לחץ להחלפה`}
          >
            <span
              className="user-avatar"
              style={{ background: member.color }}
            >
              {member.initials}
            </span>
          </button>
        </div>
      </div>

      <div className="member-filter-row" role="toolbar" aria-label="סנן לפי בן משפחה">
        <button
          className={`filter-chip${!filter ? ' active' : ''}`}
          onClick={() => onFilterChange(null)}
        >
          הכל
        </button>
        {FAMILY_MEMBERS.map((m) => (
          <button
            key={m.id}
            className={`filter-chip member-chip${filter === m.id ? ' active' : ''}`}
            onClick={() => onFilterChange(filter === m.id ? null : m.id)}
            style={{ '--mc': m.color }}
          >
            <span
              className="filter-avatar"
              style={{ background: m.color }}
            >
              {m.initials}
            </span>
            <span className="filter-label">{m.name}</span>
          </button>
        ))}
      </div>
    </header>
  );
}
