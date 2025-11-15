
'use client';

import { useEffect, useState } from 'react';

export default function EditTransactionModal({ transaction, onClose, onSave }) {
  const [description, setDescription] = useState(transaction.description);
  const [amount, setAmount] = useState(transaction.amount);
  const [type, setType] = useState(transaction.type);
  const [category, setCategory] = useState(transaction.category || 'General');
  const [date, setDate] = useState(transaction.date);

  // close on ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...transaction,
      description: description.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    });
  };

  return (
    <div className="modal-backdrop-custom">
      <div className="modal-dialog-custom">
        <div className="card border-0 rounded-4 shadow-lg overflow-hidden">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Edit Transaction</h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={onClose}
            >
              ✕
            </button>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="vstack gap-3">
              <div>
                <label className="form-label">Description</label>
                <input
                  className="form-control rounded-3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control rounded-3"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div className="d-flex gap-2">
                <div className="flex-grow-1">
                  <label className="form-label">Type</label>
                  <select
                    className="form-select rounded-3"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div className="flex-grow-1">
                  <label className="form-label">Category</label>
                  <input
                    className="form-control rounded-3"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control rounded-3"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
