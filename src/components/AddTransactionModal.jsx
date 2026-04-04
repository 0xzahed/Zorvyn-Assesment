import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';

const today = new Date().toISOString().slice(0, 10);

export default function AddTransactionModal({ open, onClose, onAdded }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState({ desc: '', amt: '', type: 'expense', cat: 'Food', date: today });
  const [error, setError] = useState('');
  const fieldClassName = 'w-full rounded-lg border border-border-2 bg-bg-3 px-3 py-[9px] text-[13px] text-text-1 outline-none';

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
    if (onAdded) onAdded('Transaction added successfully');
    onClose();
  };

  if (!open) return null;

  const modalContent = (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/75 p-4"
    >
      <div className="slide-up w-full max-w-[400px] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-border-2 bg-bg-2 p-[30px]">
        <div className="mb-[22px] font-serif text-[22px] font-medium text-text-1">
          Add transaction
        </div>

        {error && (
          <div className="mb-3.5 rounded-lg border border-red bg-[var(--red-bg)] px-3 py-2 text-[12px] text-red">
            {error}
          </div>
        )}

        <div className="mb-3.5">
          <label className="mb-[5px] block font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Description</label>
          <input
            value={form.desc}
            onChange={e => set('desc', e.target.value)}
            placeholder="e.g. Grocery run"
            className={fieldClassName}
          />
        </div>

        <div className="mb-3.5">
          <label className="mb-[5px] block font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Amount (BDT)</label>
          <input
            type="number"
            value={form.amt}
            onChange={e => set('amt', e.target.value)}
            placeholder="0"
            min="0"
            className={fieldClassName}
          />
        </div>

        <div className="mb-3.5">
          <label className="mb-[5px] block font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Type</label>
          <select
            value={form.type}
            onChange={e => set('type', e.target.value)}
            className={`${fieldClassName} cursor-pointer`}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="mb-3.5">
          <label className="mb-[5px] block font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Category</label>
          <select
            value={form.cat}
            onChange={e => set('cat', e.target.value)}
            className={`${fieldClassName} cursor-pointer`}
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="mb-3.5">
          <label className="mb-[5px] block font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={e => set('date', e.target.value)}
            className={fieldClassName}
          />
        </div>

        <div className="mt-[22px] flex justify-end gap-[10px]">
          <button
            onClick={onClose}
            className="rounded-lg border border-border-2 bg-bg-3 px-[18px] py-[9px] text-[13px] text-text-2"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="rounded-lg border-none bg-blue px-[22px] py-[9px] text-[13px] font-medium text-white"
          >
            Save transaction
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

AddTransactionModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onAdded: PropTypes.func,
};
