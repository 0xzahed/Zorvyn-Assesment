import React from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';

export default function ConfirmDialog({ open, onClose, onConfirm, title, message }) {
  if (!open) return null;

  const dialogContent = (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="slide-up w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-border-2 bg-bg-2 p-8">
        <h2
          id="confirm-dialog-title"
          className="font-serif text-xl font-medium mb-4 text-text-1"
        >
          {title}
        </h2>

        <p className="text-sm text-text-2 mb-6">
          {message}
        </p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="bg-bg-3 border border-border-2 rounded-lg px-5 py-2.5 text-text-2 text-sm hover:bg-bg-4 transition-colors"
            aria-label="Cancel action"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="bg-red border-none rounded-lg px-5 py-2.5 text-white text-sm font-medium hover:bg-red/90 transition-colors"
            aria-label="Confirm deletion"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(dialogContent, document.body);
}

ConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
};
