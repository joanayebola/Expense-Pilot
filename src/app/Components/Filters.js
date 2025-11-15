// src/app/Components/Filters.js
'use client';

export default function Filters({
  filters,
  setFilters,
  categories,
  expenses,
}) {
  const months = Array.from(
    new Set(expenses.map((e) => e.date?.slice(0, 7)).filter(Boolean))
  ).sort((a, b) => (a > b ? -1 : 1));

  return (
    <div className="card card-panel">
      <div className="card-body py-3">
        <div className="row g-2 align-items-center">
          <div className="col-md-4">
            <input
              className="form-control form-control-sm rounded-3"
              placeholder="Search description..."
              value={filters.search}
              onChange={(e) =>
                setFilters((p) => ({ ...p, search: e.target.value }))
              }
            />
          </div>
          <div className="col-md-2 col-6">
            <select
              className="form-select form-select-sm rounded-3"
              value={filters.type}
              onChange={(e) =>
                setFilters((p) => ({ ...p, type: e.target.value }))
              }
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="col-md-3 col-6">
            <select
              className="form-select form-select-sm rounded-3"
              value={filters.category}
              onChange={(e) =>
                setFilters((p) => ({ ...p, category: e.target.value }))
              }
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <select
              className="form-select form-select-sm rounded-3"
              value={filters.month}
              onChange={(e) =>
                setFilters((p) => ({ ...p, month: e.target.value }))
              }
            >
              <option value="all">All Months</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
