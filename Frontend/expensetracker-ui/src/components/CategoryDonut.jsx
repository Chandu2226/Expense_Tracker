import React, { useMemo, useState } from 'react';
import { formatCompactCurrency, getCategoryMeta } from '../utils/formatters';

export default function CategoryDonut({
  expenses,
  currency,
  selectedCategory,
  onSelectCategory,
}) {
  const [hoveredCat, setHoveredCat] = useState(null);

  const { segments, total } = useMemo(() => {
    const map = new Map();
    let grandTotal = 0;
    expenses.forEach((e) => {
      const cat = e.category || 'Other';
      const amt = Number(e.amount) || 0;
      grandTotal += amt;
      const cur = map.get(cat) || { category: cat, amount: 0, count: 0 };
      cur.amount += amt;
      cur.count += 1;
      map.set(cat, cur);
    });

    const sorted = Array.from(map.values()).sort((a, b) => b.amount - a.amount);
    return { segments: sorted, total: grandTotal };
  }, [expenses]);

  const radius = 72;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const arcs = segments.map((seg) => {
    const fraction = total > 0 ? seg.amount / total : 0;
    const dashLength = Math.max(fraction * circumference - 3, 2);
    const offset = -cumulativeOffset;
    cumulativeOffset += fraction * circumference;
    return {
      ...seg,
      fraction,
      dashArray: `${dashLength} ${circumference}`,
      dashOffset: offset,
      meta: getCategoryMeta(seg.category),
    };
  });

  const activeSeg =
    arcs.find((a) => a.category === hoveredCat) ||
    arcs.find((a) => a.category === selectedCategory) ||
    arcs[0] ||
    null;

  return (
    <div className="glass-card panel-pad" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div className="card-header-row" style={{ marginBottom: 10 }}>
        <div>
          <div className="card-eyebrow">CATEGORY SPECTRUM</div>
          <h3 className="card-title">Allocation Ring</h3>
        </div>
        {selectedCategory !== 'ALL' && (
          <button
            className="seg-tab active"
            onClick={() => onSelectCategory('ALL')}
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Reset
          </button>
        )}
      </div>

      {arcs.length === 0 ? (
        <div style={{ height: 220, display: 'grid', placeItems: 'center', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          No category distribution yet.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={{ position: 'relative', width: 184, height: 184 }}>
            <svg width="184" height="184" viewBox="0 0 184 184" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="92"
                cy="92"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth={strokeWidth}
              />
              {arcs.map((arc) => {
                const isSelected = selectedCategory === arc.category || hoveredCat === arc.category;
                return (
                  <circle
                    key={arc.category}
                    cx="92"
                    cy="92"
                    r={radius}
                    fill="none"
                    stroke={arc.meta.color}
                    strokeWidth={isSelected ? strokeWidth + 4 : strokeWidth}
                    strokeDasharray={arc.dashArray}
                    strokeDashoffset={arc.dashOffset}
                    strokeLinecap="round"
                    style={{
                      cursor: 'pointer',
                      filter: isSelected ? `drop-shadow(0 0 10px ${arc.meta.color})` : 'none',
                      opacity:
                        selectedCategory !== 'ALL' && selectedCategory !== arc.category ? 0.35 : 1,
                      transition: 'all 0.22s ease',
                    }}
                    onMouseEnter={() => setHoveredCat(arc.category)}
                    onMouseLeave={() => setHoveredCat(null)}
                    onClick={() =>
                      onSelectCategory(selectedCategory === arc.category ? 'ALL' : arc.category)
                    }
                  />
                );
              })}
            </svg>

            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                pointerEvents: 'none',
              }}
            >
              <div className="card-eyebrow" style={{ color: activeSeg?.meta.color }}>
                {activeSeg ? activeSeg.category : 'TOTAL'}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.22rem', marginTop: 2 }}>
                {activeSeg ? formatCompactCurrency(activeSeg.amount, currency) : '—'}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                {activeSeg ? `${Math.round(activeSeg.fraction * 100)}% • ${activeSeg.count}x` : ''}
              </div>
            </div>
          </div>

          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {arcs.slice(0, 6).map((arc) => {
              const active = selectedCategory === arc.category;
              return (
                <button
                  key={arc.category}
                  onClick={() => onSelectCategory(active ? 'ALL' : arc.category)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
                    padding: '6px 9px',
                    borderRadius: 9,
                    border: `1px solid ${active ? arc.meta.color : 'rgba(255,255,255,0.07)'}`,
                    background: active ? `${arc.meta.color}1a` : 'rgba(255,255,255,0.025)',
                    color: 'var(--text-primary)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: arc.meta.color,
                        boxShadow: `0 0 8px ${arc.meta.color}`,
                        flexShrink: 0,
                      }}
                    />
                    {arc.category}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                    {Math.round(arc.fraction * 100)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
