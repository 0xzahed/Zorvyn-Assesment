import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const pages = ['dashboard', 'transactions', 'insights'];
const pageLabels = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };

export default function Topbar() {
  const { state, dispatch } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [state.activePage]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-[100] border-b border-border-1 bg-bg-2">
      <div className="mx-auto flex h-[60px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-7">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-2 bg-bg-3 text-text-2 shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-bg-4 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Open menu"
          >
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${mobileMenuOpen ? 'rotate-90' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M4 7H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M7 12H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M10 17H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <div className="shrink-0 font-serif text-[22px] font-semibold tracking-tight text-text-1">
            Fin<span className="text-blue">sight</span>
          </div>
        </div>

        <nav className="hidden gap-0.5 overflow-x-auto rounded-[10px] border border-border-1 bg-bg-3 p-[3px] md:flex">
          {pages.map((p) => (
            <button
              key={p}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: p })}
              className={`whitespace-nowrap rounded-lg border-none px-[18px] py-[6px] text-[13px] transition-all duration-200 ${
                state.activePage === p
                  ? 'bg-bg-5 font-medium text-text-1'
                  : 'bg-transparent font-normal text-text-3 hover:text-text-2'
              }`}
              aria-label={`Navigate to ${pageLabels[p]}`}
              aria-current={state.activePage === p ? 'page' : undefined}
            >
              {pageLabels[p]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-border-2 bg-bg-3 px-[14px] py-[7px] md:flex">
            <span
              className={`inline-block h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                state.role === 'admin' ? 'bg-amber shadow-[0_0_8px_var(--amber)]' : 'bg-green shadow-[0_0_8px_var(--green)]'
              }`}
              aria-hidden="true"
            />
            <label htmlFor="role-select-desktop" className="sr-only">Select user role</label>
            <select
              id="role-select-desktop"
              value={state.role}
              onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
              className="cursor-pointer border-none bg-transparent font-sans text-[13px] text-text-1 outline-none [&>option]:bg-white [&>option]:text-black"
              aria-label="User role selector"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="md:hidden" />
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav" className="fixed inset-0 z-[250] md:hidden">
          <button
            type="button"
            className="drawer-fade-in absolute inset-0 bg-black/60 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close drawer"
          />

          <aside className="drawer-slide-in-left absolute left-0 top-0 h-full w-[82%] max-w-[320px] border-r border-border-1 bg-bg-2 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
            <div className="mb-4 flex items-center justify-between border-b border-border-1 pb-3">
              <div className="font-serif text-[20px] font-semibold tracking-tight text-text-1">
                Fin<span className="text-blue">sight</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-border-2 bg-bg-3 p-2 text-text-2"
                aria-label="Close menu"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="grid gap-2">
              {pages.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    dispatch({ type: 'SET_PAGE', payload: p });
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-[13px] transition-all ${
                    state.activePage === p
                      ? 'border-border-2 bg-bg-5 font-medium text-text-1'
                      : 'border-border-1 bg-bg-3 text-text-2'
                  }`}
                  aria-label={`Navigate to ${pageLabels[p]}`}
                  aria-current={state.activePage === p ? 'page' : undefined}
                >
                  {pageLabels[p]}
                </button>
              ))}
            </nav>

            <div className="mt-4 rounded-xl border border-border-2 bg-bg-3 p-3">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.07em] text-text-3">Role</div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                    state.role === 'admin' ? 'bg-amber shadow-[0_0_8px_var(--amber)]' : 'bg-green shadow-[0_0_8px_var(--green)]'
                  }`}
                  aria-hidden="true"
                />
                <label htmlFor="role-select-mobile" className="sr-only">Select user role</label>
                <select
                  id="role-select-mobile"
                  value={state.role}
                  onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
                  className="w-full cursor-pointer border-none bg-transparent font-sans text-[13px] text-text-1 outline-none [&>option]:bg-white [&>option]:text-black"
                  aria-label="User role selector"
                >
                  <option value="viewer">Viewer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
