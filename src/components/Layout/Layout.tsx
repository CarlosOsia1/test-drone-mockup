import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ViewType } from '../../App';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={onViewChange} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};