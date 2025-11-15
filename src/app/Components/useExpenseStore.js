// src/app/Components/useExpenseStore.js
'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'expense-tracker-v1';
const CATEGORY_KEY = 'expense-tracker-categories-v1';
const DEFAULT_CATEGORIES = ['General', 'Food', 'Transport', 'Salary', 'Shopping'];

export function useExpenseStore() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [loaded, setLoaded] = useState(false);

  // load once
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedExpenses = window.localStorage.getItem(STORAGE_KEY);
    if (savedExpenses) {
      try {
        setExpenses(JSON.parse(savedExpenses));
      } catch (e) {
        console.error('Failed to parse expenses', e);
      }
    }

    const savedCategories = window.localStorage.getItem(CATEGORY_KEY);
    if (savedCategories) {
      try {
        const parsed = JSON.parse(savedCategories);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCategories(parsed);
        }
      } catch (e) {
        console.error('Failed to parse categories', e);
      }
    }

    setLoaded(true);
  }, []);

  // save whenever it changes
  useEffect(() => {
    if (!loaded) return;
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses, loaded]);

  useEffect(() => {
    if (!loaded) return;
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
  }, [categories, loaded]);

  return {
    loaded,
    expenses,
    setExpenses,
    categories,
    setCategories,
  };
}
