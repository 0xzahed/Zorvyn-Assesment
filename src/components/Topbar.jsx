import React from 'react';
import { useApp } from '../context/AppContext';

const pages = ['dashboard', 'transactions', 'insights'];
const pageLabels = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };

export default function Topbar() {
  const { state, dispatch } = useApp();

  return (
    <header className="bg-bg-2 border-b border-border-1 sticky top-0 z-[100]">
      <div className="max-w-7xl w-full mx-auto px-7 h-[60px] flex items-center justify-between gap-3">
        <div className="font-serif text-[22px] font-semibold tracking-tight text-text-1 flex-shrink-0">
          Fin<span className="text-blue">sight</span>
        </div>

        <nav className="flex gap-0.5 bg-bg-3 border border-border-1 rounded-[10px] p-[3px] overflow-x-auto">
          {pages.map(p => (
            <button
              key={p}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: p })}
              className={`px-[18px] py-[6px] rounded-lg border-none transition-all duration-200 whitespace-nowrap text-[13px] ${
                state.activePage === p
                  ? 'bg-bg-5 text-text-1 font-medium'
                  : 'bg-transparent text-text-3 font-normal hover:text-text-2'
              }`}
              aria-label={`Navigate to ${pageLabels[p]}`}
              aria-current={state.activePage === p ? 'page' : undefined}
            >
              {pageLabels[p]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 bg-bg-3 border border-border-2 rounded-full py-[7px] px-[14px] flex-shrink-0">
          <span
            className={`w-2 h-2 rounded-full inline-block flex-shrink-0 transition-all duration-300 ${
              state.role === 'admin' ? 'bg-amber shadow-[0_0_8px_var(--amber)]' : 'bg-green shadow-[0_0_8px_var(--green)]'
            }`}
            aria-hidden="true"
          />
          <label htmlFor="role-select" className="sr-only">Select user role</label>
          <select
            id="role-select"
            value={state.role}
            onChange={e => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
            className="bg-transparent border-none text-text-1 text-[13px] cursor-pointer outline-none font-sans [&>option]:bg-white [&>option]:text-black"
            aria-label="User role selector"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </header>
  );
}
