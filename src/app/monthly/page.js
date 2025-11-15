// src/app/monthly/page.js
'use client';

import Link from 'next/link';
import { useExpenseStore } from '../Components/useExpenseStore';

export default function MonthlyIndexPage() {
  const { loaded, expenses } = useExpenseStore();

  const months = Array.from(
    new Set(expenses.map((e) => e.date?.slice(0, 7)).filter(Boolean))
  ).sort((a, b) => (a > b ? -1 : 1));

  return (
    <main className="container-xl app-shell py-4">

      <div className="card card-panel">
        <div className="card-header bg-white border-0">
          <h6 className="mb-0">Monthly reports</h6>
        </div>
        <div className="list-group list-group-flush">
          {months.length === 0 ? (
            <p className="p-3 mb-0 text-muted">No monthly data yet.</p>
          ) : (
            months.map((m) => (
              <Link
                key={m}
                href={`/monthly/${m}`}
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
              >
                <span>{m}</span>
                <i className="bi bi-chevron-right"></i>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
