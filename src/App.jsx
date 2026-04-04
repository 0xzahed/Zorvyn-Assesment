import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';
import './styles/global.css';

function Pages() {
  const { state } = useApp();
  return (
    <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7 max-w-7xl w-full mx-auto">
      {state.activePage === 'dashboard'    && <Dashboard />}
      {state.activePage === 'transactions' && <Transactions />}
      {state.activePage === 'insights'     && <Insights />}
    </main>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <Topbar />
        <Pages />
      </div>
    </AppProvider>
  );
}
