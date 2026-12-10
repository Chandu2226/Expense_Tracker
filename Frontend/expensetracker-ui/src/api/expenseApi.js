const API_BASE = import.meta.env.VITE_API_BASE || '/expense';

async function parseResponse(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `HTTP ${res.status}`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export const expenseApi = {
  async pingHello() {
    const res = await fetch(`${API_BASE}/hello`);
    return parseResponse(res);
  },

  async getAllExpenses() {
    const res = await fetch(`${API_BASE}/getExpenses`);
    return parseResponse(res);
  },

  async getExpenseById(expenseId) {
    const res = await fetch(`${API_BASE}/getExpense/${expenseId}`);
    return parseResponse(res);
  },

  async getExpensesByCategory(category) {
    const res = await fetch(`${API_BASE}/getExpense/cat/${encodeURIComponent(category)}`);
    return parseResponse(res);
  },

  async createExpense(payload) {
    const res = await fetch(`${API_BASE}/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return parseResponse(res);
  },

  async updateExpense(expenseId, payload) {
    const res = await fetch(`${API_BASE}/update/${expenseId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return parseResponse(res);
  },

  async deleteExpense(expenseId) {
    const res = await fetch(`${API_BASE}/del/${expenseId}`, {
      method: 'DELETE',
    });
    return parseResponse(res);
  },
};
