import React from 'react';
import { useApp } from '../context/AppContext';

const fmt = v => '৳' + Math.round(v).toLocaleString();

export default function SummaryCards() {
  const { summary, state } = useApp();
  const { income, expense, balance } = summary;
  const savingsRate = income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0;

  const cards = [
    {
      label: 'Net Balance',
      value: fmt(balance),
      valueColor: balance >= 0 ? 'var(--green)' : 'var(--red)',
      sub: `${savingsRate}% savings rate`,
      subColor: 'var(--text3)',
      accent: 'linear-gradient(90deg, var(--blue), var(--purple))',
    },
    {
      label: 'Total Income',
      value: fmt(income),
      valueColor: 'var(--green)',
      sub: `${state.transactions.filter(t => t.type === 'income').length} transactions`,
      subColor: 'var(--text3)',
      accent: 'var(--green)',
    },
    {
      label: 'Total Expenses',
      value: fmt(expense),
      valueColor: 'var(--red)',
      sub: `${state.transactions.filter(t => t.type === 'expense').length} transactions`,
      subColor: 'var(--text3)',
      accent: 'var(--red)',
    },
    {
      label: 'Transactions',
      value: state.transactions.length,
      valueColor: 'var(--text)',
      sub: `${[...new Set(state.transactions.map(t => t.cat))].length} categories`,
      subColor: 'var(--text3)',
      accent: 'var(--purple)',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`slide-up stagger-${i + 1}`}
          style={{
            background: 'var(--bg2)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '20px 22px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)', marginBottom: 10 }}>
            {card.label}
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, fontFamily: 'var(--mono)', letterSpacing: '-1px', lineHeight: 1, color: card.valueColor }}>
            {card.value}
          </div>
          <div style={{ fontSize: 12, color: card.subColor, marginTop: 8 }}>
            {card.sub}
          </div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, background: card.accent }} />
        </div>
      ))}
    </div>
  );
}
