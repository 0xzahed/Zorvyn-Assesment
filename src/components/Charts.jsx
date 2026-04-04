import React from 'react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useApp } from '../context/AppContext';
import { TREND_DATA, CAT_COLORS } from '../data/transactions';

const fmt = v => '৳' + Math.round(v).toLocaleString();

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '10px 14px' }}>
        <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4, fontFamily: 'var(--mono)' }}>{label}</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--blue)', fontFamily: 'var(--mono)' }}>
          {fmt(payload[0].value)}
        </div>
      </div>
    );
  }
  return null;
};

export function TrendChart() {
  const { summary } = useApp();

  const data = TREND_DATA.map(d =>
    d.month === 'Mar' ? { ...d, balance: summary.income - summary.expense } : d
  );

  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>Balance trend</span>
        <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>Last 6 months</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5b8def" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#5b8def" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#5f5d73', fontSize: 11, fontFamily: 'var(--mono)' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#5f5d73', fontSize: 11, fontFamily: 'var(--mono)' }} axisLine={false} tickLine={false} tickFormatter={v => '৳' + Math.round(v / 1000) + 'k'} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="balance" stroke="#5b8def" strokeWidth={2} fill="url(#balanceGrad)" dot={{ fill: '#5b8def', r: 4, strokeWidth: 0 }} activeDot={{ r: 6, fill: '#5b8def' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={11} fontFamily="var(--mono)" fontWeight={500}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function DonutChart() {
  const { catTotals } = useApp();
  const data = catTotals.slice(0, 6).map(([name, value]) => ({ name, value }));

  const total = data.reduce((a, d) => a + d.value, 0);

  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>Spending breakdown</span>
        <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>By category</span>
      </div>
      {data.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>No expense data</div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" labelLine={false} label={renderCustomLabel}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CAT_COLORS[entry.name] || '#888'} stroke="var(--bg2)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [fmt(value), '']} contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 16px', marginTop: 12 }}>
            {data.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text2)' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: CAT_COLORS[d.name] || '#888', flexShrink: 0 }} />
                {d.name} {total > 0 ? `${Math.round(d.value / total * 100)}%` : ''}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
