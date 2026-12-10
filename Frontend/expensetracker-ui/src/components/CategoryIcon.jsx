import React from 'react';
import {
  Utensils,
  Plane,
  ShoppingBag,
  Receipt,
  Film,
  HeartPulse,
  Cpu,
  Sparkles,
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  Wallet,
} from 'lucide-react';
import { getCategoryMeta } from '../utils/formatters';

const CATEGORY_ICONS = {
  food: Utensils,
  travel: Plane,
  shopping: ShoppingBag,
  bills: Receipt,
  entertainment: Film,
  health: HeartPulse,
  tech: Cpu,
};

export function CategoryBadgeIcon({ category, size = 18, boxSize = 40 }) {
  const key = (category || '').trim().toLowerCase();
  const Icon = CATEGORY_ICONS[key] || Sparkles;
  const meta = getCategoryMeta(category);

  return (
    <div
      style={{
        width: boxSize,
        height: boxSize,
        borderRadius: Math.round(boxSize * 0.32),
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0,
        color: meta.color,
        background: `linear-gradient(135deg, ${meta.color}26, ${meta.color}0a)`,
        border: `1px solid ${meta.color}55`,
        boxShadow: `0 0 18px ${meta.glow}`,
      }}
    >
      <Icon size={size} strokeWidth={2.1} />
    </div>
  );
}

export function PaymentModeIcon({ mode, size = 14 }) {
  const key = (mode || '').toLowerCase();
  if (key.includes('upi')) return <Smartphone size={size} />;
  if (key.includes('credit') || key.includes('debit') || key.includes('card')) {
    return <CreditCard size={size} />;
  }
  if (key.includes('bank') || key.includes('net')) return <Landmark size={size} />;
  if (key.includes('cash')) return <Banknote size={size} />;
  return <Wallet size={size} />;
}
