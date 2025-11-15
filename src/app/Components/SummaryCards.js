import { useCurrency } from './Currency';

export default function SummaryCards({ balance, totalIncome, totalExpense }) {
  const { format } = useCurrency();
  return (
    <div className="row g-3">
      <div className="col-md-4">
        <div className="summary-card summary-balance">
          <div className="summary-icon"><i className="bi bi-wallet2" /></div>
          <div>
            <p className="summary-label mb-1">Balance</p>
            <p className="summary-value mb-1">{format(balance)}</p>
            <small className="text-white-50">Income - Expense</small>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="summary-card summary-income">
          <div className="summary-icon"><i className="bi bi-graph-up-arrow" /></div>
          <div>
            <p className="summary-label mb-1">Total Income</p>
            <p className="summary-value mb-1">{format(totalIncome)}</p>
            <small className="text-white-50">All time</small>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="summary-card summary-expense">
          <div className="summary-icon"><i className="bi bi-cash-coin" /></div>
          <div>
            <p className="summary-label mb-1">Total Expense</p>
            <p className="summary-value mb-1">{format(totalExpense)}</p>
            <small className="text-white-50">All time</small>
          </div>
        </div>
      </div>
    </div>
  );
}
