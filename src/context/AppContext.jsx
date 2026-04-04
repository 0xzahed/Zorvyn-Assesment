import React, { createContext, useContext, useReducer, useMemo, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/transactions';

const AppContext = createContext(null);

// Load from localStorage or use default
const loadState = () => {
  try {
    const saved = localStorage.getItem('finsight_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        transactions: parsed.transactions || INITIAL_TRANSACTIONS,
        role: parsed.role || 'viewer',
        filters: { search: '', type: '', category: '' },
        sortAsc: false,
        activePage: 'dashboard',
      };
    }
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
  }
  return {
    transactions: INITIAL_TRANSACTIONS,
    role: 'viewer',
    filters: { search: '', type: '', category: '' },
    sortAsc: false,
    activePage: 'dashboard',
  };
};

const initialState = loadState();

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_PAGE':
      return { ...state, activePage: action.payload };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, [action.key]: action.value } };
    case 'TOGGLE_SORT':
      return { ...state, sortAsc: !state.sortAsc };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    default:
      return state;
  }
}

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

export function useApp() {
  return useContext(AppContext);
}
