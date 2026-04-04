import React from 'react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid, PieChart, Pie, Cell
} from 'recharts';
import { useApp } from '../context/AppContext';
import { TREND_DATA, CAT_COLORS } from '../data/transactions';

const fmt = v => '৳' + Math.round(v).toLocaleString();

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border-2 bg-bg-3 px-[14px] py-[10px]">
        <div className="mb-1 font-mono text-[11px] text-text-3">{label}</div>
        <div className="font-mono text-[16px] font-medium text-blue">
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
    <div className="rounded-[12px] border border-border-1 bg-bg-2 p-[22px]">
      <div className="mb-[18px] flex items-center justify-between">
        <span className="text-[13px] font-medium text-text-2">Balance trend</span>
        <span className="font-mono text-[11px] text-text-3">Last 6 months</span>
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
    <div className="rounded-[12px] border border-border-1 bg-bg-2 p-[22px]">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-text-2">Spending breakdown</span>
        <span className="font-mono text-[11px] text-text-3">By category</span>
      </div>
      {data.length === 0 ? (
        <div className="p-10 text-center text-text-3">No expense data</div>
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
          <div className="mt-3 flex flex-wrap gap-y-2.5 gap-x-4">
            {data.map(d => (
              <div key={d.name} className="flex items-center gap-1.5 text-[12px] text-text-2">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{ background: CAT_COLORS[d.name] || '#888' }}
                />
                {d.name} {total > 0 ? `${Math.round(d.value / total * 100)}%` : ''}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
