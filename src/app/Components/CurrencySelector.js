'use client';

import { useCurrency, SUPPORTED } from './Currency';
export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="dropdown">
      <button
        className="btn btn-light btn-sm dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {currency.code}
      </button>
      <ul className="dropdown-menu dropdown-menu-end">
        {SUPPORTED.map((c) => (
          <li key={c.code}>
            <button
              className={`dropdown-item ${currency.code === c.code ? 'active' : ''}`}
              onClick={() => setCurrency({ code: c.code, locale: c.locale })}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
