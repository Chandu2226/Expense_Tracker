export const CATEGORY_CONFIG = {
  Food: { color: '#00f5d4', glow: 'rgba(0, 245, 212, 0.38)', label: 'Food & Dining' },
  Travel: { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.38)', label: 'Travel & Transit' },
  Shopping: { color: '#ff4d8d', glow: 'rgba(255, 77, 141, 0.38)', label: 'Shopping & Gear' },
  Bills: { color: '#ffb800', glow: 'rgba(255, 184, 0, 0.38)', label: 'Utilities & Bills' },
  Entertainment: { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.38)', label: 'Entertainment' },
  Health: { color: '#22c55e', glow: 'rgba(34, 197, 94, 0.38)', label: 'Health & Wellness' },
  Tech: { color: '#6366f1', glow: 'rgba(99, 102, 241, 0.38)', label: 'Tech & Cloud' },
  Other: { color: '#94a3b8', glow: 'rgba(148, 163, 184, 0.32)', label: 'Other' },
};

export const PAYMENT_MODES = [
  'UPI',
  'Credit Card',
  'Debit Card',
  'Net Banking',
  'Cash',
  'Wallet',
];

const FALLBACK_PALETTE = [
  '#00f5d4',
  '#7b5cff',
  '#ff4d8d',
  '#ffb800',
  '#38bdf8',
  '#22c55e',
  '#f97316',
];

export function getCategoryMeta(category) {
  if (!category) return CATEGORY_CONFIG.Other;
  const exact = CATEGORY_CONFIG[category];
  if (exact) return exact;
  const matchedKey = Object.keys(CATEGORY_CONFIG).find(
    (k) => k.toLowerCase() === category.trim().toLowerCase()
  );
  if (matchedKey) return CATEGORY_CONFIG[matchedKey];

  let hash = 0;
  for (let i = 0; i < category.length; i += 1) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = FALLBACK_PALETTE[Math.abs(hash) % FALLBACK_PALETTE.length];
  return { color, glow: `${color}55`, label: category };
}

export function formatCurrency(value, currency = 'INR') {
  const num = Number(value) || 0;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
  }).format(num);
}

export function formatCompactCurrency(value, currency = 'INR') {
  const num = Number(value) || 0;
  const symbol = currency === 'INR' ? '₹' : currency === 'EUR' ? '€' : '$';
  if (Math.abs(num) >= 100000) return `${symbol}${(num / 100000).toFixed(2)}L`;
  if (Math.abs(num) >= 1000) return `${symbol}${(num / 1000).toFixed(1)}K`;
  return formatCurrency(num, currency);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export const SAMPLE_EXPENSES = [
  {
    title: 'Cloud GPU & Hosting Cluster',
    description: 'Monthly Kubernetes node pool and managed PostgreSQL backup snapshot.',
    amount: 4850,
    category: 'Tech',
    paymentMode: 'Credit Card',
    expenseDate: '2026-12-01',
    merchantName: 'DigitalOcean',
    location: 'Remote / US-East',
  },
  {
    title: 'Artisan Espresso & Brunch',
    description: 'Team architecture sync over pour-over coffee and sourdough bowls.',
    amount: 1420,
    category: 'Food',
    paymentMode: 'UPI',
    expenseDate: '2026-12-02',
    merchantName: 'Third Wave Coffee',
    location: 'Indiranagar, Bengaluru',
  },
  {
    title: 'High-Speed Rail Ticket',
    description: 'Roundtrip express corridor pass for client sprint demo.',
    amount: 3290,
    category: 'Travel',
    paymentMode: 'Net Banking',
    expenseDate: '2026-12-03',
    merchantName: 'IRCTC Executive',
    location: 'Hyderabad Central',
  },
  {
    title: 'Mechanical Keycap & Desk Mat',
    description: 'Custom PBT translucent keycaps and acoustic felt desk pad.',
    amount: 2799,
    category: 'Shopping',
    paymentMode: 'Credit Card',
    expenseDate: '2026-12-04',
    merchantName: 'Keychron Studio',
    location: 'Online Store',
  },
  {
    title: 'Fiber Gigabit Internet',
    description: 'Symmetric 1 Gbps fiber uplink billing cycle.',
    amount: 1799,
    category: 'Bills',
    paymentMode: 'UPI',
    expenseDate: '2026-12-05',
    merchantName: 'ACT Fibernet',
    location: 'Hyderabad',
  },
  {
    title: 'IMAX Sci-Fi Premiere',
    description: 'Laser IMAX evening tickets with snacks.',
    amount: 1180,
    category: 'Entertainment',
    paymentMode: 'Wallet',
    expenseDate: '2026-12-06',
    merchantName: 'PVR ICON',
    location: 'Hitech City',
  },
  {
    title: 'Athletic Recovery & Lab Panel',
    description: 'Annual preventive diagnostics & physiotherapy session.',
    amount: 2450,
    category: 'Health',
    paymentMode: 'Debit Card',
    expenseDate: '2026-12-07',
    merchantName: 'Apollo Diagnostics',
    location: 'Jubilee Hills',
  },
  {
    title: 'Midnight Ramen & Sushi Bar',
    description: 'Late-night celebration after Spring Boot deployment.',
    amount: 1960,
    category: 'Food',
    paymentMode: 'UPI',
    expenseDate: '2026-12-08',
    merchantName: 'Nori & Broth',
    location: 'Banjara Hills',
  },
];
