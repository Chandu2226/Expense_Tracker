import React from 'react';
import { X, Calendar, MapPin, Store, Pencil, Trash2, Code2 } from 'lucide-react';
import { CategoryBadgeIcon, PaymentModeIcon } from './CategoryIcon';
import { formatCurrency, formatDate, getCategoryMeta } from '../utils/formatters';

export default function ExpenseInspector({
  expense,
  currency,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!expense) return null;
  const meta = getCategoryMeta(expense.category);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="card-header-row" style={{ marginBottom: 22 }}>
          <div>
            <div className="card-eyebrow" style={{ color: meta.color }}>
              EXPENSE RECORD #{expense.expenseId}
            </div>
            <h3 className="card-title" style={{ fontSize: '1.25rem' }}>
              Transaction Telemetry
            </h3>
          </div>
          <button className="icon-action-btn" onClick={onClose} aria-label="Close inspector">
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            padding: 20,
            borderRadius: 18,
            background: `linear-gradient(145deg, ${meta.color}18, rgba(255,255,255,0.03))`,
            border: `1px solid ${meta.color}44`,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <CategoryBadgeIcon category={expense.category} size={22} boxSize={48} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.12rem' }}>
                {expense.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: meta.color, fontWeight: 600 }}>
                {expense.category || 'Other'}
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.15rem',
              fontWeight: 700,
              letterSpacing: '-0.03em',
            }}
          >
            {formatCurrency(expense.amount, currency)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
          <div className="meta-chip" style={{ padding: '11px 14px', justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={15} color="#38bdf8" /> Date
            </span>
            <strong style={{ fontFamily: 'var(--font-mono)', color: '#fff' }}>
              {formatDate(expense.expenseDate)}
            </strong>
          </div>

          <div className="meta-chip" style={{ padding: '11px 14px', justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <PaymentModeIcon mode={expense.paymentMode} size={15} /> Payment Mode
            </span>
            <strong style={{ color: '#fff' }}>{expense.paymentMode || '—'}</strong>
          </div>

          <div className="meta-chip" style={{ padding: '11px 14px', justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Store size={15} color="#00f5d4" /> Merchant
            </span>
            <strong style={{ color: '#fff' }}>{expense.merchantName || '—'}</strong>
          </div>

          <div className="meta-chip" style={{ padding: '11px 14px', justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={15} color="#ff4d8d" /> Location
            </span>
            <strong style={{ color: '#fff' }}>{expense.location || '—'}</strong>
          </div>
        </div>

        <div style={{ marginBottom: 22 }}>
          <div className="card-eyebrow" style={{ marginBottom: 8 }}>DESCRIPTION</div>
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              fontSize: '0.86rem',
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {expense.description || 'No description provided for this transaction.'}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div className="card-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <Code2 size={13} /> SPRING BOOT ENTITY PAYLOAD
          </div>
          <pre
            style={{
              margin: 0,
              padding: 14,
              borderRadius: 12,
              background: 'rgba(2, 4, 10, 0.7)',
              border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.73rem',
              color: '#a5f3fc',
              overflowX: 'auto',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {JSON.stringify(expense, null, 2)}
          </pre>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn-ghost"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => onEdit(expense)}
          >
            <Pencil size={15} /> Edit Record
          </button>
          <button
            className="btn-ghost"
            style={{
              flex: 1,
              justifyContent: 'center',
              color: '#fda4af',
              borderColor: 'rgba(255, 77, 141, 0.35)',
              background: 'rgba(255, 77, 141, 0.1)',
            }}
            onClick={() => onDelete(expense)}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
