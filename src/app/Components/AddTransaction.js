'use client';

import { useMemo, useState } from 'react';

const today = () => new Date().toISOString().slice(0, 10);

export default function AddTransaction({
  onAdd,
  categories = [],
  setCategories, 
}) {

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [date, setDate] = useState(today());

  // pick first category or "General"
  const firstCategory = useMemo(
    () => (categories && categories.length ? categories[0] : 'General'),
    [categories]
  );

  const [category, setCategory] = useState(firstCategory);
  const [customCategory, setCustomCategory] = useState('');

  // when categories list arrives/changes, make sure select is valid
  const effectiveCategory = categories.includes(category) ? category : firstCategory;

  const isCustom = category === '__custom__';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) return;

    const finalCategory = isCustom
      ? (customCategory.trim() || 'General')
      : effectiveCategory;

    // if user typed a brand new category, persist it (when setCategories provided)
    if (finalCategory && setCategories && !categories.includes(finalCategory)) {
      setCategories((prev) => [...prev, finalCategory]);
    }

    onAdd({
      description: description.trim(),
      amount: Number(amount),
      type,
      date,
      category: finalCategory,
    });

    // reset fields
    setDescription('');
    setAmount('');
    setType('expense');
    setDate(today());
    setCategory(firstCategory);
    setCustomCategory('');
  };

  return (
    <div className="card card-panel">
      <div className="card-header bg-white border-0 pb-0">
        <h5 className="card-title mb-0">Add Transaction</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit} className="vstack gap-3">
          {/* Description */}
          <div>
            <label className="form-label">Description</label>
            <input
              className="form-control form-control-sm rounded-3"
              placeholder="e.g. Grocery, Salary..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label className="form-label">Amount</label>
            <input
              type="number"
              min="0"
              step="0.01"
              className="form-control form-control-sm rounded-3"
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {/* Type + Category */}
          <div className="d-flex gap-2">
            <div className="flex-grow-1">
              <label className="form-label">Type</label>
              <select
                className="form-select form-select-sm rounded-3"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="flex-grow-1">
              <label className="form-label">Category</label>
              <select
                className="form-select form-select-sm rounded-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="__custom__">+ Custom…</option>
              </select>
            </div>
          </div>

          {/* Custom category field (only when user chooses + Custom…) */}
          {isCustom && (
            <div>
              <label className="form-label">Custom Category</label>
              <input
                className="form-control form-control-sm rounded-3"
                placeholder="e.g. Freelance"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
              />
              <div className="form-text">
                We’ll add this to your category list and use it for this transaction.
              </div>
            </div>
          )}

          {/* Date */}
          <div>
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control form-control-sm rounded-3"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-100 rounded-3 fw-semibold py-2">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
