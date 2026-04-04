import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';
import AddTransactionModal from '../components/AddTransactionModal';
import ConfirmDialog from '../components/ConfirmDialog';

const fmt = v => '৳' + Math.round(v).toLocaleString();

export default function Transactions() {
  const { state, dispatch, filteredTransactions } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null, desc: '' });
  const [toast, setToast] = useState({ show: false, message: '' });
  const isAdmin = state.role === 'admin';

  useEffect(() => {
    if (!toast.show) return undefined;

    const timer = setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => {
    setToast({ show: true, message });
  };

  return (
    <div className="fade-in">
      {toast.show && (
        <div className="fixed left-1/2 top-5 z-[260] -translate-x-1/2 rounded-full border border-border-2 bg-bg-2 px-5 py-2 text-[13px] text-text-1 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {toast.message}
        </div>
      )}

      <div className="mb-5">
        <h1 className="font-serif text-[28px] font-medium tracking-[-0.5px] text-text-1">
          Transactions
        </h1>
        <p className="mt-1 text-[13px] text-text-3">
          Filter, sort, and explore your transaction history
        </p>
      </div>

      <div className="rounded-[12px] border border-border-1 bg-bg-2 p-[22px]">
        {/* Toolbar */}
        <div className="mb-[18px] flex flex-wrap items-center gap-[10px]">
          <input
            placeholder="Search transactions…"
            value={state.filters.search}
            onChange={e => dispatch({ type: 'SET_FILTER', key: 'search', value: e.target.value })}
            className="min-w-[160px] flex-1 rounded-lg border border-border-2 bg-bg-3 px-3 py-2 text-[13px] text-text-1 outline-none placeholder:text-text-3"
          />
          {[
            { key: 'type', label: 'All types', opts: [['', 'All types'], ['income', 'Income'], ['expense', 'Expense']] },
            { key: 'category', label: 'All categories', opts: [['', 'All categories'], ...CATEGORIES.map(c => [c, c])] },
          ].map(({ key, label, opts }) => (
            <select
              key={key}
              value={state.filters[key]}
              onChange={e => dispatch({ type: 'SET_FILTER', key, value: e.target.value })}
              className="cursor-pointer rounded-lg border border-border-2 bg-bg-3 px-[10px] py-2 text-[13px] text-text-2 outline-none"
              aria-label={label}
            >
              {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          ))}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SORT' })}
            className="flex items-center gap-1.5 rounded-lg border border-border-2 bg-bg-3 px-[14px] py-2 text-[13px] text-text-2"
          >
            Date {state.sortAsc ? '↑' : '↓'}
          </button>
          <button
            onClick={() => setModalOpen(true)}
            disabled={!isAdmin}
            title={!isAdmin ? 'Switch to Admin role to add transactions' : ''}
            className={`whitespace-nowrap rounded-lg border-none px-[18px] py-2 text-[13px] font-medium ${
              isAdmin
                ? 'cursor-pointer bg-blue text-white opacity-100'
                : 'cursor-not-allowed bg-bg-4 text-text-3 opacity-50'
            }`}
          >
            + Add
          </button>
        </div>

        {/* Table */}
        {filteredTransactions.length === 0 ? (
          <div className="py-12 text-center text-text-3">
            <div className="mb-2.5 text-[32px]">◎</div>
            <div>No transactions match your filters</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Date', 'Description', 'Category', 'Type', 'Amount', isAdmin ? 'Action' : ''].filter(Boolean).map(h => (
                    <th
                      key={h}
                      className={`border-b border-border-1 px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.07em] text-text-3 whitespace-nowrap ${h === 'Amount' ? 'text-right' : 'text-left'}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(t => (
                  <tr key={t.id} className="transition-colors duration-150 hover:bg-white/[0.025]">
                    <td className="border-b border-border-1 px-3 py-[11px] font-mono text-[12px] text-text-3 whitespace-nowrap">{t.date}</td>
                    <td className="border-b border-border-1 px-3 py-[11px] text-[13px] text-text-1">{t.desc}</td>
                    <td className="border-b border-border-1 px-3 py-[11px]">
                      <span className="rounded-full bg-bg-4 px-[10px] py-[3px] text-[11px] text-text-2">{t.cat}</span>
                    </td>
                    <td className="border-b border-border-1 px-3 py-[11px]">
                      <span
                        className={`rounded-full px-[10px] py-[3px] font-mono text-[11px] font-medium ${
                          t.type === 'income' ? 'bg-[var(--green-bg)] text-green' : 'bg-[var(--red-bg)] text-red'
                        }`}
                      >
                        {t.type}
                      </span>
                    </td>
                    <td
                      className={`border-b border-border-1 px-3 py-[11px] text-right font-mono text-[13px] font-medium whitespace-nowrap ${
                        t.type === 'income' ? 'text-green' : 'text-red'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amt)}
                    </td>
                    {isAdmin && (
                      <td className="border-b border-border-1 px-3 py-[11px] text-center">
                        <button
                          onClick={() => setDeleteConfirm({ open: true, id: t.id, desc: t.desc })}
                          className="rounded px-1.5 py-0.5 text-[14px] text-text-3"
                          title="Delete transaction"
                          aria-label={`Delete transaction: ${t.desc}`}
                        >✕</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-3.5 text-right font-mono text-[12px] text-text-3">
          {filteredTransactions.length} of {state.transactions.length} transactions
        </div>
      </div>

      <AddTransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdded={showToast}
      />

      <ConfirmDialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, id: null, desc: '' })}
        onConfirm={() => {
          dispatch({ type: 'DELETE_TRANSACTION', payload: deleteConfirm.id });
          showToast('Transaction deleted successfully');
        }}
        title="Delete transaction?"
        message={`Are you sure you want to delete "${deleteConfirm.desc}"? This action cannot be undone.`}
      />
    </div>
  );
}
