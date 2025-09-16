import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AppPage } from '../../App';

interface AppShellProps {
  children: React.ReactNode;
  currentPage: AppPage;
  onPageChange: (page: AppPage) => void;
}

export function AppShell({ children, currentPage, onPageChange }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar currentPage={currentPage} onPageChange={onPageChange} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}