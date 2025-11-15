'use client';

export default function TransactionList({ expenses, removeExpense, onEdit }) {
  return (
    <div className="card card-panel">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0">Transactions</h6>
        <span className="badge text-bg-secondary">
          {expenses.length}
        </span>
      </div>
      <div className="list-group list-group-flush">
        {expenses.length === 0 ? (
          <div className="p-4 text-center text-muted small">
            No transactions yet.
          </div>
        ) : (
          expenses.map((e) => (
            <div
              key={e.id}
              className="list-group-item d-flex justify-content-between align-items-center flex-wrap transaction-row"
            >
              <div className="d-flex flex-column gap-1">
                <div className="d-flex gap-2 align-items-center">
                  <span className="fw-semibold">{e.description}</span>
                  <span
                    className={`badge rounded-pill ${
                      e.type === 'expense'
                        ? 'bg-soft-danger'
                        : 'bg-soft-success'
                    }`}
                  >
                    {e.type}
                  </span>
                  {e.category ? (
                    <span className="badge rounded-pill bg-body-secondary">
                      {e.category}
                    </span>
                  ) : null}
                </div>
                <small className="text-muted">{e.date}</small>
              </div>
              <div className="d-flex gap-2 align-items-center">
                <span
                  className={`fw-semibold amount ${
                    e.type === 'expense' ? 'text-danger' : 'text-success'
                  }`}
                >
                  {e.type === 'expense' ? '-' : '+'}${e.amount.toFixed(2)}
                </span>
                <button
                    className="btn btn-sm btn-outline-secondary rounded-3"
                    onClick={() => onEdit && onEdit(e)}
                    title="Edit"
                  >
                    <i className="bi bi-pencil"></i>
                  </button>
                <button
                  className="btn btn-sm btn-outline-danger rounded-3"
                  onClick={() => removeExpense(e.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
