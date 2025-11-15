// src/app/monthly/[month]/page.js
'use client';

import { notFound, useParams } from 'next/navigation';
import { useExpenseStore } from '../../Components/useExpenseStore';

export default function MonthlyDetailPage() {
  const params = useParams();
  const month = params.month; // e.g. "2025-11"
  const { loaded, expenses } = useExpenseStore();

  if (!loaded) {
    return (
      <main className="container-xl app-shell py-4">
        <p>Loading…</p>
      </main>
    );
  }

  // filter by month
  const monthExpenses = expenses.filter(
    (e) => (e.date || '').slice(0, 7) === month
  );

  if (monthExpenses.length === 0) {
    // month not found
    return (
      <main className="container-xl app-shell py-4">
        <p className="text-muted">
          No data for <strong>{month}</strong>.
        </p>
      </main>
    );
  }

  const totalIncome = monthExpenses
    .filter((e) => e.type === 'income')
    .reduce((s, e) => s + e.amount, 0);
  const totalExpense = monthExpenses
    .filter((e) => e.type === 'expense')
    .reduce((s, e) => s + e.amount, 0);
  const balance = totalIncome - totalExpense;

  // category breakdown for month
  const byCategory = {};
  monthExpenses.forEach((e) => {
    const key = e.category || 'General';
    if (!byCategory[key]) {
      byCategory[key] = { income: 0, expense: 0 };
    }
    if (e.type === 'income') {
      byCategory[key].income += e.amount;
    } else {
      byCategory[key].expense += e.amount;
    }
  });

  // top 5 expenses
  const topExpenses = monthExpenses
    .filter((e) => e.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <main className="container-xl app-shell py-4">

      <h5 className="mb-3">Monthly report: {month}</h5>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="summary-card summary-balance">
            <div className="summary-icon">
              <i className="bi bi-wallet2"></i>
            </div>
            <div>
              <p className="summary-label mb-1">Balance</p>
              <p className="summary-value mb-1">${balance.toFixed(2)}</p>
              <small className="text-white-50">
                Income - Expense (this month)
              </small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="summary-card summary-income">
            <div className="summary-icon">
              <i className="bi bi-graph-up"></i>
            </div>
            <div>
              <p className="summary-label mb-1">Income</p>
              <p className="summary-value mb-1">
                ${totalIncome.toFixed(2)}
              </p>
              <small className="text-white-50">
                {monthExpenses.filter((e) => e.type === 'income').length} entries
              </small>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="summary-card summary-expense">
            <div className="summary-icon">
              <i className="bi bi-cash"></i>
            </div>
            <div>
              <p className="summary-label mb-1">Expense</p>
              <p className="summary-value mb-1">
                ${totalExpense.toFixed(2)}
              </p>
              <small className="text-white-50">
                {monthExpenses.filter((e) => e.type === 'expense').length} entries
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* category breakdown */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card card-panel h-100">
            <div className="card-header bg-white border-0">
              <h6 className="mb-0">Category breakdown</h6>
            </div>
            <div className="card-body">
              <div className="vstack gap-2">
                {Object.entries(byCategory).map(([cat, val]) => {
                  const total = val.income + val.expense;
                  return (
                    <div key={cat}>
                      <div className="d-flex justify-content-between mb-1">
                        <span>{cat}</span>
                        <span className="fw-semibold">
                          ${val.expense.toFixed(2)}
                        </span>
                      </div>
                      <div className="progress" style={{ height: '6px' }}>
                        <div
                          className="progress-bar bg-danger"
                          role="progressbar"
                          style={{
                            width:
                              totalExpense === 0
                                ? '0%'
                                : `${(val.expense / totalExpense) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* top expenses */}
        <div className="col-lg-6">
          <div className="card card-panel h-100">
            <div className="card-header bg-white border-0 d-flex justify-content-between">
              <h6 className="mb-0">Top 5 expenses</h6>
              <span className="badge text-bg-secondary">
                {topExpenses.length}
              </span>
            </div>
            <ul className="list-group list-group-flush">
              {topExpenses.length === 0 ? (
                <li className="list-group-item text-muted">
                  No expenses for this month.
                </li>
              ) : (
                topExpenses.map((e) => (
                  <li
                    key={e.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <strong>{e.description}</strong>
                      <div className="text-muted small">
                        {e.date} · {e.category || 'General'}
                      </div>
                    </div>
                    <span className="fw-semibold text-danger">
                      -${e.amount.toFixed(2)}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
