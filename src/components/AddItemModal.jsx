import { useState, useMemo, useRef, useEffect } from 'react';
import { addItem } from '../firebase';
import { PRODUCTS, CATEGORIES } from '../data/products';
import './AddItemModal.css';

export default function AddItemModal({ familyCode, member, existingItems, onClose }) {
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('all');
  const [adding,   setAdding]   = useState(null);   // product id being added
  const [added,    setAdded]    = useState(new Set()); // successfully added this session
  const searchRef = useRef(null);

  // Auto-focus search on mount
  useEffect(() => {
    const t = setTimeout(() => searchRef.current?.focus(), 200);
    return () => clearTimeout(t);
  }, []);

  // Products already in the list (by productId)
  const inListIds = useMemo(
    () => new Set(existingItems.map((i) => i.productId)),
    [existingItems],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat    = category === 'all' || p.category === category;
      const matchSearch = !q || p.name.includes(q) || p.name.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const handleAddFreeText = async () => {
    const name = search.trim();
    if (!name || adding === '__free__') return;
    setAdding('__free__');
    try {
      await addItem(familyCode, {
        productId: `custom_${Date.now()}`,
        name,
        emoji:     '✏️',
        category:  'כללי',
        unit:      'יחידה',
        quantity:  1,
        done:      false,
        addedBy:   member,
        updatedBy: member,
      });
      setSearch('');
      searchRef.current?.focus();
    } catch (err) {
      console.error('Failed to add free text item:', err);
    } finally {
      setAdding(null);
    }
  };

  const handleAdd = async (product) => {
    if (adding === product.id) return;
    setAdding(product.id);
    try {
      await addItem(familyCode, {
        productId: product.id,
        name:      product.name,
        emoji:     product.emoji,
        category:  product.category,
        unit:      product.unit,
        quantity:  1,
        done:      false,
        addedBy:   member,
        updatedBy: member,
      });
      setAdded((prev) => new Set(prev).add(product.id));
    } catch (err) {
      console.error('Failed to add item:', err);
    } finally {
      setAdding(null);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-sheet" role="dialog" aria-modal="true" aria-label="הוסף מוצר">
        <div className="modal-handle" />

        <div className="modal-header">
          <h2 className="modal-title">הוסף מוצר</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="סגור">✕</button>
        </div>

        {/* Search */}
        <div className="modal-search-wrap">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="חפש מוצר..."
            className="modal-search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        {/* Category tabs */}
        <div className="cat-tabs-wrap">
          <div className="cat-tabs">
            <button
              className={`cat-tab${category === 'all' ? ' active' : ''}`}
              onClick={() => setCategory('all')}
            >
              הכל
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`cat-tab${category === c.name ? ' active' : ''}`}
                onClick={() => setCategory(c.name)}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product list */}
        <div className="products-scroll">
          {/* Free-text row — always shown when there's a search term */}
          {search.trim() && (
            <button
              className={`product-row free-text-row${adding === '__free__' ? ' adding-free' : ''}`}
              onClick={handleAddFreeText}
              disabled={adding === '__free__'}
            >
              <span className="product-emoji">✏️</span>
              <div className="product-details">
                <span className="product-name">הוסף "{search.trim()}"</span>
                <span className="product-meta">מוצר חופשי · יחידה</span>
              </div>
              <span className="product-action">
                {adding === '__free__'
                  ? <span className="adding-spinner" />
                  : <span className="add-plus">+</span>
                }
              </span>
            </button>
          )}

          {filtered.length === 0 ? (
            <div className="no-results">
              <span>😕</span>
              <p>לא נמצאו מוצרים בקטלוג</p>
            </div>
          ) : (
            filtered.map((product) => {
              const isInList  = inListIds.has(product.id);
              const wasAdded  = added.has(product.id);
              const isAdding  = adding === product.id;

              return (
                <button
                  key={product.id}
                  className={[
                    'product-row',
                    isInList ? 'in-list' : '',
                    wasAdded ? 'just-added' : '',
                  ].join(' ')}
                  onClick={() => handleAdd(product)}
                  disabled={isAdding}
                >
                  <span className="product-emoji">{product.emoji}</span>
                  <div className="product-details">
                    <span className="product-name">{product.name}</span>
                    <span className="product-meta">
                      {product.category} · {product.unit}
                    </span>
                  </div>
                  <span className={`product-action${wasAdded ? ' added' : ''}`}>
                    {isAdding ? (
                      <span className="adding-spinner" />
                    ) : wasAdded || isInList ? (
                      <span className="added-check">✓</span>
                    ) : (
                      <span className="add-plus">+</span>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
