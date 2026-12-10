import React, { useEffect, useState } from 'react';
import { X, Save, Sparkles } from 'lucide-react';
import { CATEGORY_CONFIG, PAYMENT_MODES } from '../utils/formatters';

const CATEGORIES = Object.keys(CATEGORY_CONFIG);

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: 'Food',
  paymentMode: 'UPI',
  expenseDate: new Date().toISOString().slice(0, 10),
  merchantName: '',
  location: '',
  description: '',
};

export default function ExpenseModal({
  isOpen,
  initialExpense,
  onClose,
  onSubmit,
  saving,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialExpense) {
      setForm({
        title: initialExpense.title || '',
        amount: initialExpense.amount ?? '',
        category: initialExpense.category || 'Food',
        paymentMode: initialExpense.paymentMode || 'UPI',
        expenseDate: initialExpense.expenseDate || new Date().toISOString().slice(0, 10),
        merchantName: initialExpense.merchantName || '',
        location: initialExpense.location || '',
        description: initialExpense.description || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        expenseDate: new Date().toISOString().slice(0, 10),
      });
    }
    setError('');
  }, [isOpen, initialExpense]);

  if (!isOpen) return null;

  const handleChange = (field, val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Please enter an expense title.');
      return;
    }
    const numAmount = Number(form.amount);
    if (!form.amount || Number.isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      amount: numAmount,
      category: form.category.trim() || 'Other',
      paymentMode: form.paymentMode.trim() || 'UPI',
      expenseDate: form.expenseDate || new Date().toISOString().slice(0, 10),
      merchantName: form.merchantName.trim(),
      location: form.location.trim(),
    };

    try {
      await onSubmit(payload, initialExpense?.expenseId);
    } catch (err) {
      setError(err.message || 'Failed to save expense.');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="card-header-row" style={{ marginBottom: 20 }}>
          <div>
            <div className="card-eyebrow" style={{ color: '#00f5d4' }}>
              {initialExpense ? `EDIT ENTRY #${initialExpense.expenseId}` : 'NEW TRANSACTION TELEMETRY'}
            </div>
            <h2 className="card-title" style={{ fontSize: '1.3rem' }}>
              {initialExpense ? 'Update Expense Record' : 'Log New Expense'}
            </h2>
          </div>
          <button className="icon-action-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field full">
            <label className="field-label">Expense Title *</label>
            <input
              className="field-input"
              placeholder="e.g., Cloud GPU Cluster or Artisan Espresso"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="field-label">Amount (BigDecimal) *</label>
            <input
              className="field-input"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}
            />
          </div>

          <div className="form-field">
            <label className="field-label">Expense Date *</label>
            <input
              className="field-input"
              type="date"
              value={form.expenseDate}
              onChange={(e) => handleChange('expenseDate', e.target.value)}
              style={{ fontFamily: 'var(--font-mono)' }}
            />
          </div>

          <div className="form-field full">
            <label className="field-label">Category</label>
            <div className="chip-grid">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`select-chip ${form.category === cat ? 'active' : ''}`}
                  onClick={() => handleChange('category', cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field full">
            <label className="field-label">Payment Mode</label>
            <div className="chip-grid">
              {PAYMENT_MODES.map((mode) => (
                <button
                  type="button"
                  key={mode}
                  className={`select-chip ${form.paymentMode === mode ? 'active' : ''}`}
                  onClick={() => handleChange('paymentMode', mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label className="field-label">Merchant Name</label>
            <input
              className="field-input"
              placeholder="e.g., Third Wave Coffee"
              value={form.merchantName}
              onChange={(e) => handleChange('merchantName', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="field-label">Location</label>
            <input
              className="field-input"
              placeholder="e.g., Hyderabad / Online"
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
            />
          </div>

          <div className="form-field full">
            <label className="field-label">Description / Notes</label>
            <textarea
              className="field-textarea"
              rows={3}
              placeholder="Contextual notes, invoice ID, or sprint purpose..."
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </div>

          {error && (
            <div
              className="form-field full"
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                background: 'rgba(255, 77, 141, 0.14)',
                border: '1px solid rgba(255, 77, 141, 0.45)',
                color: '#fda4af',
                fontSize: '0.82rem',
              }}
            >
              {error}
            </div>
          )}

          <div
            className="form-field full"
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              gap: 10,
              marginTop: 8,
            }}
          >
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-glow" disabled={saving}>
              {initialExpense ? <Save size={16} /> : <Sparkles size={16} />}
              {saving ? 'Syncing...' : initialExpense ? 'Save Changes' : 'Commit Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
