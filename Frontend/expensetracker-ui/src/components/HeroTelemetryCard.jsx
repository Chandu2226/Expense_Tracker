import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, Activity, Layers, ShieldCheck, ArrowUpRight, Zap } from 'lucide-react';
import { formatCurrency, formatCompactCurrency, getCategoryMeta } from '../utils/formatters';

function AnimatedNumber({ value, currency }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;
    const duration = 520;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(start + (end - start) * eased);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{formatCurrency(display, currency)}</>;
}

function MiniSparkline({ values, color }) {
  if (!values.length) return null;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const w = 110;
  const h = 30;
  const pts = values.map((v, idx) => {
    const x = values.length === 1 ? w : (idx / (values.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke={`url(#spark-${color.replace('#', '')})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts.join(' ')}
      />
    </svg>
  );
}

export default function HeroTelemetryCard({
  expenses,
  currency,
  backendStatus,
  onOpenCreate,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const totalSpend = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const count = expenses.length;
  const avgSpend = count ? totalSpend / count : 0;
  const maxExpense = expenses.reduce(
    (best, e) => ((Number(e.amount) || 0) > (Number(best?.amount) || 0) ? e : best),
    null
  );

  // Compute top category
  const catTotals = expenses.reduce((acc, e) => {
    const k = e.category || 'Other';
    acc[k] = (acc[k] || 0) + (Number(e.amount) || 0);
    return acc;
  }, {});
  const topCatEntry = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
  const topCatMeta = topCatEntry ? getCategoryMeta(topCatEntry[0]) : getCategoryMeta('Other');

  // Compute dominant payment rail
  const railCounts = expenses.reduce((acc, e) => {
    const k = e.paymentMode || 'Other';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
  const topRail = Object.entries(railCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

  const sparkSeries = [...expenses]
    .sort((a, b) => String(a.expenseDate || '').localeCompare(String(b.expenseDate || '')))
    .slice(-10)
    .map((e) => Number(e.amount) || 0);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 9,
      mx: x * 100,
      my: y * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <section className="hero-grid">
      {/* 3D Holographic Vault Card */}
      <div
        ref={cardRef}
        className="holo-vault-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div
          className="holo-sheen"
          style={{
            background: `radial-gradient(circle 280px at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.14), transparent 70%)`,
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="holo-chip" />
            <div>
              <div className="card-eyebrow" style={{ color: '#a5f3fc' }}>
                TOTAL CAPITAL OUTFLOW
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                expensetracker81 • Live Telemetry
              </div>
            </div>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              background:
                backendStatus === 'online'
                  ? 'rgba(0, 245, 212, 0.14)'
                  : 'rgba(255, 184, 0, 0.14)',
              border: `1px solid ${
                backendStatus === 'online'
                  ? 'rgba(0, 245, 212, 0.45)'
                  : 'rgba(255, 184, 0, 0.45)'
              }`,
              color: backendStatus === 'online' ? '#00f5d4' : '#ffb800',
            }}
          >
            <Zap size={12} />
            {backendStatus === 'online' ? 'PORT 9999 LIVE' : 'SANDBOX MODE'}
          </span>
        </div>

        <div>
          <div className="hero-amount">
            <AnimatedNumber value={totalSpend} currency={currency} />
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Across <strong style={{ color: '#fff' }}>{count}</strong> recorded transactions
            {topCatEntry ? (
              <>
                {' '}
                • Leading vector:{' '}
                <strong style={{ color: topCatMeta.color }}>{topCatEntry[0]}</strong>
              </>
            ) : null}
          </div>
        </div>

        <div className="hero-meta-strip">
          <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
            <div>
              <div className="card-eyebrow">AVG TICKET</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.96rem' }}>
                {formatCompactCurrency(avgSpend, currency)}
              </div>
            </div>
            <div>
              <div className="card-eyebrow">DOMINANT RAIL</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.96rem' }}>
                {topRail}
              </div>
            </div>
            <div>
              <div className="card-eyebrow">PEAK ENTRY</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.96rem' }}>
                {maxExpense ? formatCompactCurrency(maxExpense.amount, currency) : '—'}
              </div>
            </div>
          </div>

          <button className="btn-primary-glow" onClick={onOpenCreate} style={{ padding: '9px 15px' }}>
            Log Expense <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* 4 High-Impact KPI Metric Tiles */}
      <div className="kpi-matrix">
        <div className="kpi-tile">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="card-eyebrow">SPEND VELOCITY</span>
            <TrendingUp size={17} color="#00f5d4" />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
            <div className="kpi-value">{formatCompactCurrency(avgSpend, currency)}</div>
            <MiniSparkline values={sparkSeries} color="#00f5d4" />
          </div>
          <div className="kpi-sub">Mean spend per transaction</div>
        </div>

        <div className="kpi-tile">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="card-eyebrow">LEDGER VOLUME</span>
            <Activity size={17} color="#7b5cff" />
          </div>
          <div className="kpi-value">{count} Entries</div>
          <div className="kpi-sub">
            {new Set(expenses.map((e) => e.expenseDate).filter(Boolean)).size} active calendar days
          </div>
        </div>

        <div className="kpi-tile">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="card-eyebrow">PEAK OUTFLOW</span>
            <Layers size={17} color="#ff4d8d" />
          </div>
          <div className="kpi-value">
            {maxExpense ? formatCompactCurrency(maxExpense.amount, currency) : '—'}
          </div>
          <div className="kpi-sub" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {maxExpense ? `${maxExpense.title} (${maxExpense.merchantName || 'Merchant'})` : 'No entries yet'}
          </div>
        </div>

        <div className="kpi-tile">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="card-eyebrow">TOP CATEGORY</span>
            <ShieldCheck size={17} color={topCatMeta.color} />
          </div>
          <div className="kpi-value" style={{ color: topCatMeta.color }}>
            {topCatEntry ? topCatEntry[0] : 'None'}
          </div>
          <div className="kpi-sub">
            {topCatEntry && totalSpend > 0
              ? `${Math.round((topCatEntry[1] / totalSpend) * 100)}% share • ${formatCompactCurrency(topCatEntry[1], currency)}`
              : 'Awaiting transactions'}
          </div>
        </div>
      </div>
    </section>
  );
}
