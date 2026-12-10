import React, { useMemo, useState } from 'react';
import { formatCurrency, formatShortDate } from '../utils/formatters';

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function CashflowChart({ expenses, currency }) {
  const [mode, setMode] = useState('spline');
  const [hoverIndex, setHoverIndex] = useState(null);

  const dailyData = useMemo(() => {
    const grouped = new Map();
    expenses.forEach((item) => {
      const dateKey = item.expenseDate || 'Undated';
      const existing = grouped.get(dateKey) || { date: dateKey, total: 0, count: 0 };
      existing.total += Number(item.amount) || 0;
      existing.count += 1;
      grouped.set(dateKey, existing);
    });
    return Array.from(grouped.values()).sort((a, b) => a.date.localeCompare(b.date));
  }, [expenses]);

  const width = 640;
  const height = 240;
  const pad = { top: 22, right: 20, bottom: 32, left: 16 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(...dailyData.map((d) => d.total), 100);

  const points = dailyData.map((d, i) => {
    const x =
      dailyData.length === 1
        ? pad.left + plotW / 2
        : pad.left + (i / (dailyData.length - 1)) * plotW;
    const y = pad.top + plotH - (d.total / maxVal) * plotH;
    return { ...d, x, y };
  });

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${pad.top + plotH} L ${points[0].x} ${
          pad.top + plotH
        } Z`
      : '';

  const hovered = hoverIndex !== null ? points[hoverIndex] : null;

  return (
    <div className="glass-card panel-pad">
      <div className="card-header-row">
        <div>
          <div className="card-eyebrow">TEMPORAL CASHFLOW PULSE</div>
          <h3 className="card-title">Daily Spend Trajectory</h3>
        </div>
        <div className="seg-tabs">
          <button
            className={`seg-tab ${mode === 'spline' ? 'active' : ''}`}
            onClick={() => setMode('spline')}
          >
            Spline
          </button>
          <button
            className={`seg-tab ${mode === 'bars' ? 'active' : ''}`}
            onClick={() => setMode('bars')}
          >
            Matrix Bars
          </button>
        </div>
      </div>

      {dailyData.length === 0 ? (
        <div
          style={{
            height: 230,
            display: 'grid',
            placeItems: 'center',
            color: 'var(--text-muted)',
            fontSize: '0.88rem',
          }}
        >
          Add expenses with dates to render the cashflow trajectory.
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <defs>
              <linearGradient id="cashflowStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7b5cff" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#00f5d4" />
              </linearGradient>
              <linearGradient id="cashflowFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.34" />
                <stop offset="65%" stopColor="#7b5cff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#04060d" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="barGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00f5d4" />
                <stop offset="100%" stopColor="#7b5cff" stopOpacity="0.7" />
              </linearGradient>
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal Grid Lines */}
            {[0.25, 0.5, 0.75, 1].map((frac) => {
              const y = pad.top + plotH * (1 - frac);
              return (
                <line
                  key={frac}
                  x1={pad.left}
                  x2={width - pad.right}
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="4 5"
                />
              );
            })}

            {mode === 'spline' ? (
              <>
                {points.length > 1 && <path d={areaPath} fill="url(#cashflowFill)" />}
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#cashflowStroke)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  filter="url(#neonGlow)"
                />
              </>
            ) : (
              points.map((pt, idx) => {
                const barW = Math.min(34, Math.max(12, plotW / (points.length * 1.65)));
                const barH = Math.max(4, pad.top + plotH - pt.y);
                return (
                  <rect
                    key={pt.date}
                    x={pt.x - barW / 2}
                    y={pt.y}
                    width={barW}
                    height={barH}
                    rx={6}
                    fill="url(#barGrad)"
                    opacity={hoverIndex === null || hoverIndex === idx ? 0.95 : 0.45}
                    style={{ transition: 'opacity 0.15s ease' }}
                  />
                );
              })
            )}

            {/* Hover Crosshair */}
            {hovered && (
              <line
                x1={hovered.x}
                x2={hovered.x}
                y1={pad.top}
                y2={pad.top + plotH}
                stroke="rgba(0, 245, 212, 0.45)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            {/* Interactive Nodes & Labels */}
            {points.map((pt, idx) => {
              const isActive = hoverIndex === idx;
              const showTick =
                points.length <= 7 || idx === 0 || idx === points.length - 1 || idx % 2 === 0;
              return (
                <g key={pt.date}>
                  {mode === 'spline' && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6.5 : 4}
                      fill={isActive ? '#00f5d4' : '#0b1022'}
                      stroke="#00f5d4"
                      strokeWidth="2.4"
                      style={{ transition: 'r 0.15s ease' }}
                    />
                  )}
                  {showTick && (
                    <text
                      x={pt.x}
                      y={height - 8}
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {formatShortDate(pt.date)}
                    </text>
                  )}
                  <rect
                    x={pt.x - Math.max(18, plotW / Math.max(points.length * 2, 2))}
                    y={pad.top}
                    width={Math.max(36, plotW / Math.max(points.length, 1))}
                    height={plotH}
                    fill="transparent"
                    style={{ cursor: 'crosshair' }}
                    onMouseEnter={() => setHoverIndex(idx)}
                  />
                </g>
              );
            })}
          </svg>

          {hovered && (
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: 12,
                padding: '8px 12px',
                borderRadius: 12,
                background: 'rgba(10, 14, 28, 0.92)',
                border: '1px solid rgba(0, 245, 212, 0.45)',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.5)',
                pointerEvents: 'none',
                fontSize: '0.78rem',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', color: '#94a3b8', fontSize: '0.7rem' }}>
                {hovered.date} • {hovered.count} {hovered.count === 1 ? 'entry' : 'entries'}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#00f5d4', fontSize: '0.96rem' }}>
                {formatCurrency(hovered.total, currency)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
