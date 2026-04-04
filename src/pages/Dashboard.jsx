import React from 'react';
import SummaryCards from '../components/SummaryCards';
import { TrendChart, DonutChart } from '../components/Charts';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { state } = useApp();

  return (
    <div className="fade-in">
      <div className="mb-5">
        <h1 className="font-serif text-[28px] font-medium tracking-[-0.5px] text-text-1">
          Financial Overview
        </h1>
        <p className="mt-1 text-[13px] text-text-3">
          {state.role === 'admin'
            ? 'Admin view — you can add and edit transactions'
            : 'Viewer mode — read-only access to your financial data'}
        </p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-[17fr_10fr] gap-3.5 max-[720px]:grid-cols-1">
        <TrendChart />
        <DonutChart />
      </div>
    </div>
  );
}
