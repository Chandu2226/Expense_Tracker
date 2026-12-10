import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Database,
  LayoutGrid,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Store,
  TableProperties,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { expenseApi } from './api/expenseApi';
import {
  SAMPLE_EXPENSES,
  formatCurrency,
  formatDate,
  getCategoryMeta,
} from './utils/formatters';
import { CategoryBadgeIcon, PaymentModeIcon } from './components/CategoryIcon';
import HeroTelemetryCard from './components/HeroTelemetryCard';
import CashflowChart from './components/CashflowChart';
import CategoryDonut from './components/CategoryDonut';
import PaymentAndMerchants from './components/PaymentAndMerchants';
import ExpenseModal from './components/ExpenseModal';
import ExpenseInspector from './components/ExpenseInspector';

const DEMO_SEEDED = SAMPLE_EXPENSES.map((item, idx) => ({
  ...item,
  expenseId: 101 + idx,
}));

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [backendStatus, setBackendStatus] = useState('checking'); // 'checking' | 'online' | 'sandbox'
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [currency, setCurrency] = useState('INR');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPayment, setSelectedPayment] = useState('ALL');
  const [sortBy, setSortBy] = useState('date-desc');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [inspectedExpense, setInspectedExpense] = useState(null);
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const loadExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const data = await expenseApi.getAllExpenses();
      setExpenses(Array.isArray(data) ? data : []);
      setBackendStatus('online');
    } catch {
      setBackendStatus('sandbox');
      setExpenses((prev) => (prev.length > 0 ? prev : DEMO_SEEDED));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const categories = useMemo(() => {
    const set = new Set(expenses.map((e) => e.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [expenses]);

  const paymentModes = useMemo(() => {
    const set = new Set(expenses.map((e) => e.paymentMode).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return expenses
      .filter((item) => {
        if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
        if (selectedPayment !== 'ALL' && item.paymentMode !== selectedPayment) return false;
        if (!q) return true;
        return [
          item.title,
          item.description,
          item.category,
          item.merchantName,
          item.location,
          item.paymentMode,
          String(item.expenseId || ''),
        ]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') {
          return String(b.expenseDate || '').localeCompare(String(a.expenseDate || ''));
        }
        if (sortBy === 'date-asc') {
          return String(a.expenseDate || '').localeCompare(String(b.expenseDate || ''));
        }
        if (sortBy === 'amount-desc') return (Number(b.amount) || 0) - (Number(a.amount) || 0);
        if (sortBy === 'amount-asc') return (Number(a.amount) || 0) - (Number(b.amount) || 0);
        return String(a.title || '').localeCompare(String(b.title || ''));
      });
  }, [expenses, searchQuery, selectedCategory, selectedPayment, sortBy]);

  const handleSaveExpense = async (payload, expenseId) => {
    setSaving(true);
    try {
      if (backendStatus === 'online') {
        if (expenseId) {
          const updated = await expenseApi.updateExpense(expenseId, payload);
          setExpenses((prev) =>
            prev.map((item) => (item.expenseId === expenseId ? updated : item))
          );
          if (inspectedExpense?.expenseId === expenseId) {
            setInspectedExpense(updated);
          }
          pushToast(`Updated "${updated.title}" in Spring Boot`);
        } else {
          const created = await expenseApi.createExpense(payload);
          setExpenses((prev) => [created, ...prev]);
          pushToast(`Saved "${created.title}" to MySQL`);
        }
      } else {
        if (expenseId) {
          const updated = { ...payload, expenseId };
          setExpenses((prev) =>
            prev.map((item) => (item.expenseId === expenseId ? updated : item))
          );
          if (inspectedExpense?.expenseId === expenseId) {
            setInspectedExpense(updated);
          }
          pushToast(`Updated "${updated.title}" (Sandbox)`);
        } else {
          const nextId =
            expenses.reduce((max, e) => Math.max(max, Number(e.expenseId) || 0), 100) + 1;
          const created = { ...payload, expenseId: nextId };
          setExpenses((prev) => [created, ...prev]);
          pushToast(`Added "${created.title}" (Sandbox)`);
        }
      }
      setModalOpen(false);
      setEditingExpense(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExpense = async (expense) => {
    const id = expense.expenseId;
    try {
      if (backendStatus === 'online') {
        await expenseApi.deleteExpense(id);
      }
      setExpenses((prev) => prev.filter((e) => e.expenseId !== id));
      if (inspectedExpense?.expenseId === id) {
        setInspectedExpense(null);
      }
      pushToast(`Deleted "${expense.title}"`);
    } catch (err) {
      pushToast(err.message || 'Delete failed', 'error');
    }
  };

  const handleInspectExpense = async (expense) => {
    setInspectedExpense(expense);
    if (backendStatus === 'online' && expense.expenseId) {
      try {
        const fresh = await expenseApi.getExpenseById(expense.expenseId);
        if (fresh) setInspectedExpense(fresh);
      } catch {
        // Keep currently selected row data if single-fetch fails
      }
    }
  };

  const handleSeedBackend = async () => {
    if (backendStatus !== 'online') return;
    setSaving(true);
    try {
      const createdList = [];
      for (const item of SAMPLE_EXPENSES) {
        const saved = await expenseApi.createExpense(item);
        createdList.push(saved);
      }
      setExpenses((prev) => [...createdList, ...prev]);
      pushToast(`Seeded ${createdList.length} sample records into MySQL`);
    } catch (err) {
      pushToast(err.message || 'Failed to seed sample expenses', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Animated Ultra-Graphic Canvas Background */}
      <div className="vortex-bg">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
        <div className="vortex-grid" />
      </div>

      <div className="app-shell">
        {/* Top Command Header */}
        <header className="topbar">
          <div className="brand-cluster">
            <div className="brand-mark">
              <Activity size={22} />
            </div>
            <div>
              <div className="brand-title">
                VORTEX
                <span className="brand-badge">SPRING BOOT 4.2</span>
              </div>
              <div className="brand-sub">
                Expense Intelligence Console • REST Telemetry on <code style={{ fontFamily: 'var(--font-mono)' }}>:9999/expense</code>
              </div>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              className={`status-pill ${backendStatus === 'online' ? 'online' : 'sandbox'}`}
              onClick={loadExpenses}
              title="Click to re-check Spring Boot API connection"
            >
              <span className="pulse-dot" />
              {backendStatus === 'checking'
                ? 'Pinging :9999...'
                : backendStatus === 'online'
                  ? 'API Connected'
                  : 'Sandbox Preview (API Offline)'}
              <RefreshCw size={12} />
            </button>

            <div className="currency-switch" role="group" aria-label="Currency selector">
              {['INR', 'USD', 'EUR'].map((curr) => (
                <button
                  key={curr}
                  className={`currency-btn ${currency === curr ? 'active' : ''}`}
                  onClick={() => setCurrency(curr)}
                >
                  {curr}
                </button>
              ))}
            </div>

            {backendStatus === 'online' && expenses.length === 0 && (
              <button className="btn-ghost" onClick={handleSeedBackend} disabled={saving}>
                <Database size={15} /> Seed 8 Samples
              </button>
            )}

            <button
              className="btn-primary-glow"
              onClick={() => {
                setEditingExpense(null);
                setModalOpen(true);
              }}
            >
              <Plus size={17} /> New Expense
            </button>
          </div>
        </header>

        {/* Hero Telemetry + 4 KPI Tiles */}
        <HeroTelemetryCard
          expenses={filteredExpenses}
          currency={currency}
          backendStatus={backendStatus}
          onOpenCreate={() => {
            setEditingExpense(null);
            setModalOpen(true);
          }}
        />

        {/* Ultra-Graphic Analytics Bento Row */}
        <section className="analytics-grid">
          <CashflowChart expenses={filteredExpenses} currency={currency} />
          <CategoryDonut
            expenses={expenses}
            currency={currency}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <PaymentAndMerchants expenses={filteredExpenses} currency={currency} />
        </section>

        {/* Command Center Ledger */}
        <section className="glass-card panel-pad">
          <div className="ledger-toolbar">
            <div className="toolbar-top">
              <div>
                <div className="card-eyebrow">TRANSACTION LEDGER</div>
                <h2 className="card-title">
                  {filteredExpenses.length} {filteredExpenses.length === 1 ? 'Record' : 'Records'} Displayed
                </h2>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
                <div className="search-box">
                  <Search size={16} />
                  <input
                    className="search-input"
                    placeholder="Search title, merchant, category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  className="filter-select"
                  value={selectedPayment}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  aria-label="Filter by payment mode"
                >
                  {paymentModes.map((m) => (
                    <option key={m} value={m}>
                      {m === 'ALL' ? 'All Payment Modes' : m}
                    </option>
                  ))}
                </select>

                <select
                  className="filter-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort expenses"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="amount-desc">Highest Amount</option>
                  <option value="amount-asc">Lowest Amount</option>
                  <option value="title-asc">Title A → Z</option>
                </select>

                <div className="seg-tabs">
                  <button
                    className={`seg-tab ${viewMode === 'cards' ? 'active' : ''}`}
                    onClick={() => setViewMode('cards')}
                    title="Visual Cards"
                  >
                    <LayoutGrid size={15} />
                  </button>
                  <button
                    className={`seg-tab ${viewMode === 'table' ? 'active' : ''}`}
                    onClick={() => setViewMode('table')}
                    title="Precision Table"
                  >
                    <TableProperties size={15} />
                  </button>
                </div>
              </div>
            </div>

            <div className="cat-pills">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                const meta = cat === 'ALL' ? null : getCategoryMeta(cat);
                return (
                  <button
                    key={cat}
                    className={`cat-pill ${active ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {meta && (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: meta.color,
                          boxShadow: `0 0 8px ${meta.color}`,
                        }}
                      />
                    )}
                    {cat === 'ALL' ? 'All Categories' : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div style={{ padding: 54, textAlign: 'center', color: 'var(--text-secondary)' }}>
              Synchronizing telemetry with Spring Boot...
            </div>
          ) : filteredExpenses.length === 0 ? (
            <div style={{ padding: 54, textAlign: 'center' }}>
              <Sparkles size={30} color="#00f5d4" style={{ marginBottom: 10 }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>
                No matching expenses found
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginBottom: 18 }}>
                Adjust your filters or log a new expense record.
              </p>
              <button
                className="btn-primary-glow"
                onClick={() => {
                  setEditingExpense(null);
                  setModalOpen(true);
                }}
              >
                <Plus size={16} /> Log Expense
              </button>
            </div>
          ) : viewMode === 'cards' ? (
            <div className="expense-grid">
              {filteredExpenses.map((expense) => {
                const meta = getCategoryMeta(expense.category);
                return (
                  <article
                    key={expense.expenseId}
                    className="expense-card"
                    onClick={() => handleInspectExpense(expense)}
                  >
                    <div className="expense-card-top">
                      <div style={{ display: 'flex', gap: 12, minWidth: 0 }}>
                        <CategoryBadgeIcon category={expense.category} />
                        <div style={{ minWidth: 0 }}>
                          <h3 className="expense-title">{expense.title}</h3>
                          <p className="expense-desc">
                            {expense.description || 'No notes attached'}
                          </p>
                        </div>
                      </div>
                      <div className="expense-amount">
                        {formatCurrency(expense.amount, currency)}
                      </div>
                    </div>

                    <div className="expense-meta-tags">
                      <span
                        className="meta-chip"
                        style={{
                          color: meta.color,
                          borderColor: `${meta.color}44`,
                          background: `${meta.color}14`,
                        }}
                      >
                        {expense.category || 'Other'}
                      </span>
                      <span className="meta-chip">
                        <PaymentModeIcon mode={expense.paymentMode} />
                        {expense.paymentMode || '—'}
                      </span>
                      {expense.merchantName && (
                        <span className="meta-chip">
                          <Store size={12} /> {expense.merchantName}
                        </span>
                      )}
                      {expense.location && (
                        <span className="meta-chip">
                          <MapPin size={12} /> {expense.location}
                        </span>
                      )}
                    </div>

                    <div className="expense-card-footer">
                      <span>
                        #{expense.expenseId} • {formatDate(expense.expenseDate)}
                      </span>
                      <div style={{ display: 'flex', gap: 6 }} onClick={(e) => e.stopPropagation()}>
                        <button
                          className="icon-action-btn"
                          title="Edit"
                          onClick={() => {
                            setEditingExpense(expense);
                            setModalOpen(true);
                          }}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          className="icon-action-btn danger"
                          title="Delete"
                          onClick={() => handleDeleteExpense(expense)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="table-wrap">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Expense</th>
                    <th>Category</th>
                    <th>Merchant & Location</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses.map((expense) => {
                    const meta = getCategoryMeta(expense.category);
                    return (
                      <tr key={expense.expenseId} onClick={() => handleInspectExpense(expense)}>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          #{expense.expenseId}
                        </td>
                        <td>
                          <div style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{expense.title}</div>
                          <div
                            style={{
                              fontSize: '0.75rem',
                              color: 'var(--text-secondary)',
                              maxWidth: 230,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {expense.description || '—'}
                          </div>
                        </td>
                        <td>
                          <span
                            className="meta-chip"
                            style={{
                              color: meta.color,
                              borderColor: `${meta.color}44`,
                              background: `${meta.color}14`,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {expense.category || 'Other'}
                          </span>
                        </td>
                        <td>
                          <div style={{ whiteSpace: 'nowrap' }}>{expense.merchantName || '—'}</div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                            {expense.location || '—'}
                          </div>
                        </td>
                        <td>
                          <span className="meta-chip" style={{ whiteSpace: 'nowrap' }}>
                            <PaymentModeIcon mode={expense.paymentMode} />
                            {expense.paymentMode || '—'}
                          </span>
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                          {formatDate(expense.expenseDate)}
                        </td>
                        <td
                          style={{
                            textAlign: 'right',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            color: '#00f5d4',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {formatCurrency(expense.amount, currency)}
                        </td>
                        <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                          <div style={{ display: 'inline-flex', gap: 6 }}>
                            <button
                              className="icon-action-btn"
                              onClick={() => {
                                setEditingExpense(expense);
                                setModalOpen(true);
                              }}
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              className="icon-action-btn danger"
                              onClick={() => handleDeleteExpense(expense)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Create / Edit Modal */}
      <ExpenseModal
        isOpen={modalOpen}
        initialExpense={editingExpense}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditingExpense(null);
        }}
        onSubmit={handleSaveExpense}
      />

      {/* Transaction Slide-Over Inspector */}
      <ExpenseInspector
        expense={inspectedExpense}
        currency={currency}
        onClose={() => setInspectedExpense(null)}
        onEdit={(exp) => {
          setEditingExpense(exp);
          setModalOpen(true);
        }}
        onDelete={handleDeleteExpense}
      />

      {/* Toasts */}
      <div className="toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type === 'error' ? 'error' : ''}`}>
            {t.type === 'error' ? (
              <AlertCircle size={17} color="#ff4d8d" />
            ) : (
              <CheckCircle2 size={17} color="#00f5d4" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
