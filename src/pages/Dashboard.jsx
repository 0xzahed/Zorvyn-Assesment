import React from 'react';
import SummaryCards from '../components/SummaryCards';
import { TrendChart, DonutChart } from '../components/Charts';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { state } = useApp();
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 500, letterSpacing: '-0.5px', color: 'var(--text)' }}>
          Financial Overview
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>
          {state.role === 'admin'
            ? 'Admin view — you can add and edit transactions'
            : 'Viewer mode — read-only access to your financial data'}
        </p>
      </div>

      <SummaryCards />

      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 14 }}>
        <TrendChart />
        <DonutChart />
      </div>

      <style>{`
        @media (max-width: 720px) {
          .dashboard-charts { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
