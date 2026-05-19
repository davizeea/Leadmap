import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { Toast } from './components/ui/Toast';
import { LandingPage } from './pages/LandingPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { Dashboard } from './pages/Dashboard';
import { SearchPage } from './pages/SearchPage';
import { LeadsPage } from './pages/LeadsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { HuntMode } from './pages/HuntMode';
import { MessagesPage } from './pages/MessagesPage';
import { HistoryPage } from './pages/HistoryPage';
import { StatsPage } from './pages/StatsPage';
import { UpgradePage } from './pages/UpgradePage';
import { SettingsPage } from './pages/SettingsPage';

function AppContent() {
  const { currentPage, isAuthenticated } = useApp();

  // Public pages
  if (currentPage === 'landing') return <LandingPage />;
  if (currentPage === 'login') return <LoginPage />;
  if (currentPage === 'register') return <RegisterPage />;

  // Protected pages
  if (!isAuthenticated) return <LandingPage />;

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'search': return <SearchPage />;
      case 'leads': return <LeadsPage />;
      case 'favorites': return <FavoritesPage />;
      case 'hunt': return <HuntMode />;
      case 'messages': return <MessagesPage />;
      case 'history': return <HistoryPage />;
      case 'stats': return <StatsPage />;
      case 'upgrade': return <UpgradePage />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppLayout>
      {renderPage()}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <Toast />
    </AppProvider>
  );
}
