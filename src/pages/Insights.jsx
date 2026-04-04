import React from 'react';
import { useApp } from '../context/AppContext';
import { CAT_COLORS } from '../data/transactions';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

const fmt = v => '৳' + Math.round(v).toLocaleString();

export default function Insights() {
  const { summary, catTotals, monthlyData, state } = useApp();
  const { income, expense, balance } = summary;

  const topCat = catTotals[0];
  const avgTxn = state.transactions.length > 0
    ? state.transactions.reduce((a, t) => a + t.amt, 0) / state.transactions.length
    : 0;
  const savingsRate = income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0;
  const maxMonth = monthlyData.reduce((a, b) => b.income > a.income ? b : a, monthlyData[0]);

  const insights = [
    {
      icon: '▲',
      label: 'Top spending category',
      value: topCat ? topCat[0] : '—',
      sub: topCat ? `${fmt(topCat[1])} total spent` : 'No expense data',
      accent: topCat ? (CAT_COLORS[topCat[0]] || 'var(--red)') : 'var(--text3)',
    },
    {
      icon: '◈',
      label: 'Savings rate',
      value: `${savingsRate}%`,
      sub: 'Of total income saved',
      accent: parseFloat(savingsRate) > 20 ? 'var(--green)' : parseFloat(savingsRate) > 0 ? 'var(--amber)' : 'var(--red)',
    },
    {
      icon: '≈',
      label: 'Average transaction',
      value: fmt(avgTxn),
      sub: `Across ${state.transactions.length} transactions`,
      accent: 'var(--blue)',
    },
    {
      icon: '◎',
      label: 'Net balance',
      value: fmt(balance),
      sub: balance >= 0 ? 'Positive cashflow' : 'Negative cashflow',
      accent: balance >= 0 ? 'var(--green)' : 'var(--red)',
    },
    {
      icon: '★',
      label: 'Best income month',
      value: maxMonth ? maxMonth.label : '—',
      sub: maxMonth ? `${fmt(maxMonth.income)} income` : '',
      accent: 'var(--purple)',
    },
    {
      icon: '⬡',
      label: 'Categories tracked',
      value: [...new Set(state.transactions.map(t => t.cat))].length,
      sub: `${state.transactions.filter(t => t.type === 'expense').length} expense transactions`,
      accent: 'var(--teal)',
    },
  ];

  return (
    <div className="fade-in">
      <div className="mb-5">
        <h1 className="font-serif text-[28px] font-medium tracking-[-0.5px] text-text-1">
          Insights
        </h1>
        <p className="mt-1 text-[13px] text-text-3">
          Patterns and observations from your financial data
        </p>
      </div>

      {/* Insight cards */}
      <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
        {insights.map((ins, i) => (
          <div
            key={ins.label}
            className={`slide-up stagger-${Math.min(i + 1, 4)} rounded-[12px] border border-border-1 border-l-[3px] bg-bg-2 p-[22px]`}
            style={{ borderLeftColor: ins.accent }}
          >
            <div className="mb-2.5 text-[18px]" style={{ color: ins.accent }}>{ins.icon}</div>
            <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">{ins.label}</div>
            <div className="font-mono text-[22px] font-medium tracking-[-0.5px] text-text-1">{ins.value}</div>
            <div className="mt-[5px] text-[12px] text-text-3">{ins.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly comparison bar chart */}
      <div className="mb-6 rounded-[12px] border border-border-1 bg-bg-2 p-[22px]">
        <div className="mb-[18px] flex items-center justify-between">
          <span className="text-[13px] font-medium text-text-2">Monthly comparison</span>
          <div className="flex gap-4 text-[12px] text-text-3">
            <span className="flex items-center gap-[5px]"><span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-green" /> Income</span>
            <span className="flex items-center gap-[5px]"><span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-red" /> Expenses</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: '#5f5d73', fontSize: 11, fontFamily: 'var(--mono)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#5f5d73', fontSize: 11, fontFamily: 'var(--mono)' }} axisLine={false} tickLine={false} tickFormatter={v => '৳' + Math.round(v / 1000) + 'k'} />
            <Tooltip formatter={(v, name) => [fmt(v), name === 'income' ? 'Income' : 'Expense']} contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 13 }} />
            <Bar dataKey="income" fill="#27c988" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="expense" fill="#e85050" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Spending by category progress */}
      <div className="rounded-[12px] border border-border-1 bg-bg-2 p-[22px]">
        <div className="mb-[18px] text-[13px] font-medium text-text-2">Spending by category</div>
        {catTotals.length === 0 ? (
          <div className="p-[30px] text-center text-text-3">No expense data yet</div>
        ) : (
          catTotals.map(([cat, val]) => {
            const max = catTotals[0][1];
            const pct = Math.round(val / max * 100);
            return (
              <div key={cat} className="mb-3.5">
                <div className="mb-[5px] flex justify-between text-[13px]">
                  <span className="text-text-2">{cat}</span>
                  <span className="font-mono text-[12px] text-text-3">{fmt(val)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded bg-bg-4">
                  <div
                    className="h-full rounded transition-[width] duration-[600ms] ease-in-out"
                    style={{ width: `${pct}%`, background: CAT_COLORS[cat] || '#888' }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
