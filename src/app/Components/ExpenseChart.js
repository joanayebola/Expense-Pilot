'use client';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export default function ExpenseChart({ expenses }) {
  const data = [
    {
      name: 'Income',
      value: expenses
        .filter(e => e.type === 'income')
        .reduce((sum, e) => sum + e.amount, 0),
    },
    {
      name: 'Expense',
      value: expenses
        .filter(e => e.type === 'expense')
        .reduce((sum, e) => sum + e.amount, 0),
    },
  ];

  const COLORS = ['#22c55e', '#ef4444'];

  return (
    <div className="card card-panel mt-3">
      <div className="card-header bg-white border-0">
        <h6 className="mb-0">Overview</h6>
      </div>
      <div className="card-body" style={{ height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
