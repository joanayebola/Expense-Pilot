'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'flowpilot-currency-v1';
const CurrencyCtx = createContext(null);

// Add/adjust as you like
export const SUPPORTED = [
  { code: 'USD', label: 'USD – $', locale: 'en-US' },
  { code: 'EUR', label: 'EUR – €', locale: 'de-DE' },
  { code: 'GBP', label: 'GBP – £', locale: 'en-GB' },
  { code: 'JPY', label: 'JPY – ¥', locale: 'ja-JP' },
  { code: 'NGN', label: 'NGN – ₦', locale: 'en-NG' },
  { code: 'GHS', label: 'GHS – ₵', locale: 'en-GH' },
];

export function CurrencyProvider({ children }) {
  const browserLocale =
    (typeof navigator !== 'undefined' && navigator.language) || 'en-US';

  const [currency, setCurrency] = useState({
    code: 'USD',
    locale: browserLocale,
  });

  // load
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.code) setCurrency(parsed);
      } catch {}
    }
  }, []);

  // persist
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(KEY, JSON.stringify(currency));
  }, [currency]);

  const formatter = useMemo(() => {
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });
  }, [currency]);

  const format = (amount) => formatter.format(Number(amount || 0));

  const value = useMemo(
    () => ({ currency, setCurrency, format }),
    [currency, format]
  );

  return <CurrencyCtx.Provider value={value}>{children}</CurrencyCtx.Provider>;
}

export const useCurrency = () => {
  const ctx = useContext(CurrencyCtx);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
};
