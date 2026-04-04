import { INITIAL_TRANSACTIONS } from '../data/transactions';

export function loadState() {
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
}

export function reducer(state, action) {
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
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.payload) };
    default:
      return state;
  }
}
