import { ReactNode } from 'react';
import { Sidebar, MobileTopBar } from './Sidebar';
import { useApp } from '../../context/AppContext';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { sidebarOpen } = useApp();

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      <Sidebar />
      <div className={`flex-1 min-h-screen transition-all duration-300 ${sidebarOpen ? 'md:ml-60' : 'md:ml-14'}`}>
        <MobileTopBar />
        <main className="p-4 md:p-7 pt-16 md:pt-7 max-w-6xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
