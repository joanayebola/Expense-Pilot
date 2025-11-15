'use client';

import { useMemo, useState } from 'react';
import AddTransaction from './Components/AddTransaction';
import TransactionList from './Components/TransactionList';
import Filters from './Components/Filters';
import SummaryCards from './Components/SummaryCards';
import ExpenseChart from './Components/ExpenseChart';
import { useExpenseStore } from './Components/useExpenseStore';

export default function ExpenseTracker() {
  const {
    loaded,
    expenses,
    setExpenses,
    categories,
    setCategories,
  } = useExpenseStore();

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    month: 'all',
    category: 'all',
  });

  if (!loaded) {
    return (
      <main className="container-xl app-shell py-4">
        <p>Loading data…</p>
      </main>
    );
  }

  // Add transaction
  const addExpense = (tx) => {
    setExpenses((prev) => [
      ...prev,
      {
        ...tx,
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      },
    ]);
  };

  // Remove transaction
  const removeExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  // Totals
  const { balance, totalIncome, totalExpense } = useMemo(() => {
    const income = expenses
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const expense = expenses
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      balance: income - expense,
      totalIncome: income,
      totalExpense: expense,
    };
  }, [expenses]);

  // Filtered results
  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (
        filters.search &&
        !e.description.toLowerCase().includes(filters.search.toLowerCase())
      ) return false;

      if (filters.type !== 'all' && e.type !== filters.type) return false;

      if (filters.category !== 'all' && e.category !== filters.category)
        return false;

      if (filters.month !== 'all') {
        const txMonth = e.date?.slice(0, 7);
        if (txMonth !== filters.month) return false;
      }

      return true;
    });
  }, [expenses, filters]);

  return (
    <main className="container-xl app-shell py-4">


      {/* Summary Cards */}
      <SummaryCards
        balance={balance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
      />

      <div className="row g-4 mt-1">
        {/* LEFT: Add Form */}
        <div className="col-lg-4">
          <AddTransaction
            onAdd={addExpense}
            categories={categories}
            setCategories={setCategories}
          />
        </div>

        {/* RIGHT: Filters + List + Chart */}
        <div className="col-lg-8 d-flex flex-column gap-3">
          <Filters
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            expenses={expenses}
          />

          <TransactionList
            expenses={filteredExpenses}
            removeExpense={removeExpense}
            categories={categories}
            setCategories={setCategories}
          />

          {/* Chart uses ALL data */}
          <ExpenseChart expenses={expenses} />
        </div>
      </div>
    </main>
  );
}
