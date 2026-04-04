import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';
import AddTransactionModal from '../components/AddTransactionModal';
import ConfirmDialog from '../components/ConfirmDialog';

const fmt = v => '৳' + Math.round(v).toLocaleString();

export default function Transactions() {
  const { state, dispatch, filteredTransactions } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null, desc: '' });
  const isAdmin = state.role === 'admin';

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 500, letterSpacing: '-0.5px', color: 'var(--text)' }}>
          Transactions
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>
          Filter, sort, and explore your transaction history
        </p>
      </div>

      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22 }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            placeholder="Search transactions…"
            value={state.filters.search}
            onChange={e => dispatch({ type: 'SET_FILTER', key: 'search', value: e.target.value })}
            style={{ flex: 1, minWidth: 160, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none' }}
          />
          {[
            { key: 'type', label: 'All types', opts: [['', 'All types'], ['income', 'Income'], ['expense', 'Expense']] },
            { key: 'category', label: 'All categories', opts: [['', 'All categories'], ...CATEGORIES.map(c => [c, c])] },
          ].map(({ key, label, opts }) => (
            <select
              key={key}
              value={state.filters[key]}
              onChange={e => dispatch({ type: 'SET_FILTER', key, value: e.target.value })}
              style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '8px 10px', color: 'var(--text2)', fontSize: 13, outline: 'none', cursor: 'pointer' }}
            >
              {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          ))}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SORT' })}
            style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '8px 14px', color: 'var(--text2)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}
          >
            Date {state.sortAsc ? '↑' : '↓'}
          </button>
          <button
            onClick={() => setModalOpen(true)}
            disabled={!isAdmin}
            title={!isAdmin ? 'Switch to Admin role to add transactions' : ''}
            style={{ background: isAdmin ? 'var(--blue)' : 'var(--bg4)', border: 'none', borderRadius: 8, padding: '8px 18px', color: isAdmin ? '#fff' : 'var(--text3)', fontSize: 13, fontWeight: 500, opacity: isAdmin ? 1 : 0.5, cursor: isAdmin ? 'pointer' : 'not-allowed', whiteSpace: 'nowrap' }}
          >
            + Add
          </button>
        </div>

        {/* Table */}
        {filteredTransactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text3)' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>◎</div>
            <div>No transactions match your filters</div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Date', 'Description', 'Category', 'Type', 'Amount', isAdmin ? 'Action' : ''].filter(Boolean).map(h => (
                    <th key={h} style={{ textAlign: h === 'Amount' ? 'right' : 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--mono)', fontWeight: 500, borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(t => (
                  <tr key={t.id} style={{ transition: 'background .15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '11px 12px', fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--text3)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{t.date}</td>
                    <td style={{ padding: '11px 12px', fontSize: 13, color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{t.desc}</td>
                    <td style={{ padding: '11px 12px', borderBottom: '1px solid var(--border)' }}>
                      <span style={{ background: 'var(--bg4)', color: 'var(--text2)', padding: '3px 10px', borderRadius: 20, fontSize: 11 }}>{t.cat}</span>
                    </td>
                    <td style={{ padding: '11px 12px', borderBottom: '1px solid var(--border)' }}>
                      <span style={{ background: t.type === 'income' ? 'var(--green-bg)' : 'var(--red-bg)', color: t.type === 'income' ? 'var(--green)' : 'var(--red)', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontFamily: 'var(--mono)', fontWeight: 500 }}>
                        {t.type}
                      </span>
                    </td>
                    <td style={{ padding: '11px 12px', textAlign: 'right', fontSize: 13, fontFamily: 'var(--mono)', fontWeight: 500, color: t.type === 'income' ? 'var(--green)' : 'var(--red)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amt)}
                    </td>
                    {isAdmin && (
                      <td style={{ padding: '11px 12px', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
                        <button
                          onClick={() => setDeleteConfirm({ open: true, id: t.id, desc: t.desc })}
                          style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 14, padding: '2px 6px', borderRadius: 4 }}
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

        <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text3)', textAlign: 'right', fontFamily: 'var(--mono)' }}>
          {filteredTransactions.length} of {state.transactions.length} transactions
        </div>
      </div>

      <AddTransactionModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <ConfirmDialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, id: null, desc: '' })}
        onConfirm={() => dispatch({ type: 'DELETE_TRANSACTION', payload: deleteConfirm.id })}
        title="Delete transaction?"
        message={`Are you sure you want to delete "${deleteConfirm.desc}"? This action cannot be undone.`}
      />
    </div>
  );
}
