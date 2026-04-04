import React from 'react';
import { useApp } from '../context/AppContext';
import { CAT_COLORS } from '../data/transactions';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell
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

  const maxMonthVal = Math.max(...monthlyData.flatMap(d => [d.income, d.expense]));

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 500, letterSpacing: '-0.5px', color: 'var(--text)' }}>
          Insights
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>
          Patterns and observations from your financial data
        </p>
      </div>

      {/* Insight cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 24 }}>
        {insights.map((ins, i) => (
          <div key={ins.label} className={`slide-up stagger-${Math.min(i + 1, 4)}`} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22,
            borderLeft: `3px solid ${ins.accent}`,
          }}>
            <div style={{ fontSize: 18, marginBottom: 10, color: ins.accent }}>{ins.icon}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--mono)', marginBottom: 6 }}>{ins.label}</div>
            <div style={{ fontSize: 22, fontWeight: 500, fontFamily: 'var(--mono)', color: 'var(--text)', letterSpacing: '-0.5px' }}>{ins.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 5 }}>{ins.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly comparison bar chart */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>Monthly comparison</span>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text3)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--green)', display: 'inline-block' }} /> Income</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--red)', display: 'inline-block' }} /> Expenses</span>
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
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)', marginBottom: 18 }}>Spending by category</div>
        {catTotals.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: 'var(--text3)' }}>No expense data yet</div>
        ) : (
          catTotals.map(([cat, val]) => {
            const max = catTotals[0][1];
            const pct = Math.round(val / max * 100);
            return (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                  <span style={{ color: 'var(--text2)' }}>{cat}</span>
                  <span style={{ fontFamily: 'var(--mono)', color: 'var(--text3)', fontSize: 12 }}>{fmt(val)}</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg4)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: CAT_COLORS[cat] || '#888', borderRadius: 4, transition: 'width .6s ease' }} />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
