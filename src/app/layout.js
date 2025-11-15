import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';  
import './globals.css';

import AppNavbar from './Components/AppNavbar';
import BootstrapClient from './Components/BootstrapClient';
import { CurrencyProvider } from './Components/Currency'; // <- make sure file name is lowercase `currency.js`

export const metadata = {
  title: 'ExpensePilot', // or FlowPilot
  description: 'Simple modern finance tracker',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
      <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
        />
      </head>
      <body className="app-body">
        {/* Client-only bootstrap JS loader */}
        <BootstrapClient />

        <CurrencyProvider>
          <AppNavbar />
          <main className="container-xl app-shell py-4">{children}</main>
        </CurrencyProvider>
      </body>
    </html>
  );
}
