import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';

const today = new Date().toISOString().slice(0, 10);

export default function AddTransactionModal({ open, onClose }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState({ desc: '', amt: '', type: 'expense', cat: 'Food', date: today });
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) setForm({ desc: '', amt: '', type: 'expense', cat: 'Food', date: today });
    setError('');
  }, [open]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.desc.trim()) { setError('Description is required'); return; }
    const amt = parseFloat(form.amt);
    if (!amt || amt <= 0) { setError('Enter a valid amount'); return; }
    if (!form.date) { setError('Date is required'); return; }
    dispatch({ type: 'ADD_TRANSACTION', payload: { id: Date.now(), ...form, amt } });
    onClose();
  };

  if (!open) return null;

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
    >
      <div className="slide-up" style={{ background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 16, padding: 30, width: 400, maxWidth: '100%' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 500, marginBottom: 22, color: 'var(--text)' }}>
          Add transaction
        </div>

        {error && (
          <div style={{ background: 'var(--red-bg)', border: '1px solid var(--red)', borderRadius: 8, padding: '8px 12px', marginBottom: 14, fontSize: 12, color: 'var(--red)' }}>
            {error}
          </div>
        )}

        {[
          { label: 'Description', el: <input value={form.desc} onChange={e => set('desc', e.target.value)} placeholder="e.g. Grocery run" /> },
          { label: 'Amount (BDT)', el: <input type="number" value={form.amt} onChange={e => set('amt', e.target.value)} placeholder="0" min="0" /> },
          {
            label: 'Type', el: (
              <select value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            )
          },
          {
            label: 'Category', el: (
              <select value={form.cat} onChange={e => set('cat', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            )
          },
          { label: 'Date', el: <input type="date" value={form.date} onChange={e => set('date', e.target.value)} /> },
        ].map(({ label, el }) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--mono)', marginBottom: 5 }}>{label}</label>
            {React.cloneElement(el, {
              style: {
                width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)',
                borderRadius: 8, padding: '9px 12px', color: 'var(--text)', fontSize: 13,
                outline: 'none', ...el.props.style
              }
            })}
          </div>
        ))}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 22 }}>
          <button
            onClick={onClose}
            style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '9px 18px', color: 'var(--text2)', fontSize: 13 }}
          >
            Cancel
          </button>
          <button
            onClick={save}
            style={{ background: 'var(--blue)', border: 'none', borderRadius: 8, padding: '9px 22px', color: '#fff', fontSize: 13, fontWeight: 500 }}
          >
            Save transaction
          </button>
        </div>
      </div>
    </div>
  );
}

AddTransactionModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
