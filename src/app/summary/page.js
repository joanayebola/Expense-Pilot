'use client';

import { useExpenseStore } from '../Components/useExpenseStore';
import { useCurrency } from '../Components/Currency';
export default function SummaryPage() {
  const { loaded, expenses } = useExpenseStore();
  const { format } = useCurrency(); // 👈 get formatter from context

  if (!loaded) return <p className="text-muted">Loading…</p>;

  const totalIncome = expenses
    .filter((e) => e.type === 'income')
    .reduce((s, e) => s + e.amount, 0);

  const totalExpense = expenses
    .filter((e) => e.type === 'expense')
    .reduce((s, e) => s + e.amount, 0);

  const balance = totalIncome - totalExpense;

  // by category
  const byCategory = {};
  expenses.forEach((e) => {
    const key = e.category || 'General';
    if (!byCategory[key]) byCategory[key] = { income: 0, expense: 0 };
    if (e.type === 'income') byCategory[key].income += e.amount;
    else byCategory[key].expense += e.amount;
  });

  const latest = [...expenses]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 10);

  return (
    <div className="page-stack">
      {/* Summary cards */}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="summary-card summary-balance">
            <div className="summary-icon"><i className="bi bi-wallet2" /></div>
            <div>
              <p className="summary-label mb-1">All-time balance</p>
              <p className="summary-value mb-1">{format(balance)}</p> {/* 👈 */}
              <small className="text-white-50">Income − Expense</small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="summary-card summary-income">
            <div className="summary-icon"><i className="bi bi-graph-up-arrow" /></div>
            <div>
              <p className="summary-label mb-1">All-time income</p>
              <p className="summary-value mb-1">{format(totalIncome)}</p> {/* 👈 */}
              <small className="text-white-50">
                {expenses.filter((e) => e.type === 'income').length} entries
              </small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="summary-card summary-expense">
            <div className="summary-icon"><i className="bi bi-cash-coin" /></div>
            <div>
              <p className="summary-label mb-1">All-time expense</p>
              <p className="summary-value mb-1">{format(totalExpense)}</p> {/* 👈 */}
              <small className="text-white-50">
                {expenses.filter((e) => e.type === 'expense').length} entries
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div className="card card-panel">
        <div className="card-header bg-white border-0"><h6 className="mb-0">Category breakdown</h6></div>
        <div className="card-body">
          {Object.keys(byCategory).length === 0 ? (
            <p className="text-muted mb-0">No data yet.</p>
          ) : (
            <div className="vstack gap-2">
              {Object.entries(byCategory).map(([cat, val]) => (
                <div key={cat} className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{cat}</strong>
                    <div className="text-muted small">
                      Income: {format(val.income)} · Expense: {format(val.expense)} {/* 👈 */}
                    </div>
                  </div>
                  <span className={`badge ${val.expense > val.income ? 'bg-soft-danger' : 'bg-soft-success'}`}>
                    {(val.income - val.expense >= 0 ? '+' : '−')}
                    {format(Math.abs(val.income - val.expense))} {/* 👈 */}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Latest transactions */}
      <div className="card card-panel">
        <div className="card-header bg-white border-0 d-flex justify-content-between">
          <h6 className="mb-0">Latest transactions</h6>
          <span className="badge text-bg-secondary">{latest.length}</span>
        </div>
        <ul className="list-group list-group-flush">
          {latest.map((e) => (
            <li key={e.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{e.description}</strong>
                <div className="text-muted small">{e.date} · {e.category || 'General'}</div>
              </div>
              <span className={`fw-semibold ${e.type === 'expense' ? 'text-danger' : 'text-success'}`}>
                {e.type === 'expense' ? '−' : '+'}{format(e.amount)} {/* 👈 */}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
