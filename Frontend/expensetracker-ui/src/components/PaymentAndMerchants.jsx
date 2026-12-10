import React, { useMemo } from 'react';
import { MapPin, Store } from 'lucide-react';
import { PaymentModeIcon } from './CategoryIcon';
import { formatCompactCurrency } from '../utils/formatters';

const RAIL_COLORS = ['#00f5d4', '#7b5cff', '#38bdf8', '#ff4d8d', '#ffb800', '#22c55e'];

export default function PaymentAndMerchants({ expenses, currency }) {
  const { rails, merchants, total } = useMemo(() => {
    const railMap = new Map();
    const merchMap = new Map();
    let sum = 0;

    expenses.forEach((e) => {
      const amt = Number(e.amount) || 0;
      sum += amt;

      const mode = e.paymentMode || 'Unspecified';
      const r = railMap.get(mode) || { mode, amount: 0, count: 0 };
      r.amount += amt;
      r.count += 1;
      railMap.set(mode, r);

      const merchant = e.merchantName || 'Direct Merchant';
      const m = merchMap.get(merchant) || {
        merchant,
        location: e.location || 'Unspecified',
        amount: 0,
        count: 0,
      };
      m.amount += amt;
      m.count += 1;
      merchMap.set(merchant, m);
    });

    return {
      rails: Array.from(railMap.values()).sort((a, b) => b.amount - a.amount),
      merchants: Array.from(merchMap.values()).sort((a, b) => b.amount - a.amount).slice(0, 4),
      total: sum,
    };
  }, [expenses]);

  return (
    <div className="glass-card panel-pad" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <div className="card-header-row" style={{ marginBottom: 12 }}>
          <div>
            <div className="card-eyebrow">PAYMENT RAILS</div>
            <h3 className="card-title">Channel Telemetry</h3>
          </div>
        </div>

        <div className="rail-list">
          {rails.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>No payment data.</div>
          ) : (
            rails.slice(0, 4).map((r, i) => {
              const pct = total > 0 ? Math.round((r.amount / total) * 100) : 0;
              const color = RAIL_COLORS[i % RAIL_COLORS.length];
              return (
                <div key={r.mode}>
                  <div className="rail-item-top">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
                      <span style={{ color }}><PaymentModeIcon mode={r.mode} /></span>
                      {r.mode}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      {formatCompactCurrency(r.amount, currency)} ({pct}%)
                    </span>
                  </div>
                  <div className="rail-track">
                    <div
                      className="rail-fill"
                      style={{
                        width: `${Math.max(pct, 4)}%`,
                        background: `linear-gradient(90deg, ${color}, ${color}88)`,
                        boxShadow: `0 0 12px ${color}66`,
                      }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="card-eyebrow" style={{ marginBottom: 10 }}>TOP MERCHANTS & LOCATIONS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {merchants.map((m) => (
            <div
              key={m.merchant}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '8px 10px',
                borderRadius: 11,
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  <Store size={13} color="#38bdf8" />
                  {m.merchant}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.71rem',
                    color: 'var(--text-muted)',
                    marginTop: 2,
                  }}
                >
                  <MapPin size={11} />
                  {m.location}
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: '#00f5d4' }}>
                {formatCompactCurrency(m.amount, currency)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
