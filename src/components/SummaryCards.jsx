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
    <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`slide-up stagger-${i + 1} relative overflow-hidden rounded-[12px] border border-border-1 bg-bg-2 px-[22px] py-5`}
        >
          <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-text-3">
            {card.label}
          </div>
          <div
            className="font-mono text-[26px] font-medium leading-none tracking-[-1px]"
            style={{ color: card.valueColor }}
          >
            {card.value}
          </div>
          <div className="mt-2 text-[12px]" style={{ color: card.subColor }}>
            {card.sub}
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: card.accent }} />
        </div>
      ))}
    </div>
  );
}
