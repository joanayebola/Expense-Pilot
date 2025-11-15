'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CurrencySelector from './CurrencySelector';

export default function AppNavbar() {
  const pathname = usePathname();
  const isActive = (href) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <nav className="navbar navbar-expand-md app-navbar sticky-top">
      <div className="container-xl">
        <Link href="/" className="navbar-brand d-flex align-items-center gap-2">
          <span className="brand-logo">💸</span>
          <span className="fw-bold">ExpensePilot</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-md-2 mt-3 mt-md-0 me-3">
            <li className="nav-item">
              <Link href="/" className={`nav-link nav-pill ${isActive('/') ? 'active' : ''}`}>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/summary" className={`nav-link nav-pill ${isActive('/summary') ? 'active' : ''}`}>
                Summary
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/monthly" className={`nav-link nav-pill ${isActive('/monthly') ? 'active' : ''}`}>
                Monthly
              </Link>
            </li>
          </ul>

          {/* 👇 Currency dropdown lives here */}
          <CurrencySelector />
        </div>
      </div>
    </nav>
  );
}
