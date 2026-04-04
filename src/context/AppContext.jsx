import React, { useReducer, useMemo, useEffect } from 'react';
import { loadState, reducer } from './appUtils';
import { AppContext } from './createAppContext';

export { useApp } from './createAppContext';

const initialState = loadState();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Save transactions and role to localStorage whenever they change
  useEffect(() => {
    try {
      const toSave = {
        transactions: state.transactions,
        role: state.role,
      };
      localStorage.setItem('finsight_state', JSON.stringify(toSave));
    } catch (error) {
      console.error('Failed to save state to localStorage:', error);
    }
  }, [state.transactions, state.role]);

  const summary = useMemo(() => {
    const income = state.transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amt, 0);
    const expense = state.transactions.filter(t => t.type === 'expense').reduce((a, t) => a + t.amt, 0);
    return { income, expense, balance: income - expense };
  }, [state.transactions]);

  const filteredTransactions = useMemo(() => {
    const { search, type, category } = state.filters;
    return state.transactions
      .filter(t => {
        const matchSearch = t.desc.toLowerCase().includes(search.toLowerCase()) ||
          t.cat.toLowerCase().includes(search.toLowerCase());
        const matchType = !type || t.type === type;
        const matchCat = !category || t.cat === category;
        return matchSearch && matchType && matchCat;
      })
      .sort((a, b) => state.sortAsc
        ? a.date.localeCompare(b.date)
        : b.date.localeCompare(a.date));
  }, [state.transactions, state.filters, state.sortAsc]);

  const catTotals = useMemo(() => {
    const totals = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => {
      totals[t.cat] = (totals[t.cat] || 0) + t.amt;
    });
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [state.transactions]);

  const monthlyData = useMemo(() => {
    const months = [
      { label: 'Jan 2026', prefix: '2026-01' },
      { label: 'Feb 2026', prefix: '2026-02' },
      { label: 'Mar 2026', prefix: '2026-03' },
    ];
    return months.map(({ label, prefix }) => {
      const mt = state.transactions.filter(t => t.date.startsWith(prefix));
      const income = mt.filter(t => t.type === 'income').reduce((a, t) => a + t.amt, 0);
      const expense = mt.filter(t => t.type === 'expense').reduce((a, t) => a + t.amt, 0);
      return { label, income, expense };
    });
  }, [state.transactions]);

  return (
    <AppContext.Provider value={{ state, dispatch, summary, filteredTransactions, catTotals, monthlyData }}>
      {children}
    </AppContext.Provider>
  );
}

