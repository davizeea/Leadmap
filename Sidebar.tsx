import { 
  MapPin, LayoutDashboard, Search, Heart, MessageSquare, 
  BarChart3, Zap, LogOut, X, Menu, Crown, Clock,
  Target, History, Settings, ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'search', label: 'Buscar Empresas', icon: Search },
  { id: 'leads', label: 'Meus Leads', icon: Target },
  { id: 'favorites', label: 'Favoritos', icon: Heart },
  { id: 'hunt', label: 'Modo Caça Leads', icon: Zap, highlight: true },
  { id: 'messages', label: 'Templates', icon: MessageSquare },
  { id: 'history', label: 'Histórico', icon: History },
  { id: 'stats', label: 'Estatísticas', icon: BarChart3 },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export function Sidebar() {
  const { currentPage, setCurrentPage, user, logout, sidebarOpen, setSidebarOpen } = useApp();

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-60' : 'w-0 md:w-14'} overflow-hidden`}
        style={{ background: '#0e0d0b', borderRight: '1px solid rgba(255,251,240,0.05)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,251,240,0.05)' }}>
          <div
            className="w-7 h-7 flex items-center justify-center flex-shrink-0"
            style={{ border: '1px solid rgba(196,168,106,0.3)', borderRadius: '6px' }}
          >
            <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
          </div>
          {sidebarOpen && (
            <div className="flex items-center justify-between flex-1 min-w-0">
              <span
                className="font-display text-base tracking-wide"
                style={{ color: 'var(--text-1)', fontWeight: 400, letterSpacing: '0.06em' }}
              >
                LeadMap
              </span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="transition-opacity hover:opacity-60"
                style={{ color: 'var(--text-3)' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Trial badge */}
        {sidebarOpen && user?.plan === 'free' && (
          <div className="mx-3 mt-3 mb-1">
            <div className="flex items-center gap-2 px-3 py-2.5"
              style={{ background: 'rgba(196,168,106,0.06)', border: '1px solid rgba(196,168,106,0.14)', borderRadius: '8px' }}>
              <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--gold)' }} />
              <div className="min-w-0">
                <p className="text-xs font-medium" style={{ color: 'var(--gold)' }}>{user.trialDaysLeft} dias grátis</p>
                <button
                  onClick={() => setCurrentPage('upgrade')}
                  className="text-xs transition-opacity hover:opacity-80"
                  style={{ color: 'var(--text-3)' }}
                >
                  Assinar agora →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 overflow-y-auto">
          {/* Section label */}
          {sidebarOpen && (
            <p className="px-2 mb-2 text-xs tracking-widest uppercase" style={{ color: 'var(--text-3)' }}>Menu</p>
          )}
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setCurrentPage(item.id); if (window.innerWidth < 768) setSidebarOpen(false); }}
                className={`sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 text-sm transition-all duration-200
                  ${isActive ? 'active' : ''}`}
                style={{
                  color: isActive
                    ? 'var(--gold)'
                    : item.highlight
                    ? 'rgba(196,168,106,0.6)'
                    : 'var(--text-2)',
                  background: isActive
                    ? 'rgba(196,168,106,0.07)'
                    : 'transparent',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,251,240,0.03)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-1)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = item.highlight ? 'rgba(196,168,106,0.6)' : 'var(--text-2)';
                  }
                }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.highlight && (
                      <span className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: 'rgba(196,168,106,0.10)', color: 'var(--gold)', border: '1px solid rgba(196,168,106,0.18)', fontSize: '10px', letterSpacing: '0.06em' }}>
                        NOVO
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-3 h-3 opacity-30" />}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-2 py-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,251,240,0.05)' }}>
          {sidebarOpen && user && (
            <div className="flex items-center gap-2 px-2 py-2 mb-1">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0"
                style={{ background: 'rgba(196,168,106,0.12)', color: 'var(--gold)', border: '1px solid rgba(196,168,106,0.20)' }}>
                {user.name?.[0]}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium truncate" style={{ color: 'var(--text-1)' }}>{user.name}</p>
                <p className="text-xs truncate" style={{ color: 'var(--text-3)' }}>{user.plan === 'free' ? 'Plano Grátis' : 'Assinante'}</p>
              </div>
            </div>
          )}
          <button
            onClick={logout}
            className="sidebar-link w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200"
            style={{ color: 'var(--text-3)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = '#e08080';
              (e.currentTarget as HTMLElement).style.background = 'rgba(194,96,96,0.06)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-3)';
              (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export function MobileTopBar() {
  const { setSidebarOpen, currentPage, sidebarOpen } = useApp();

  const pageLabels: Record<string, string> = {
    dashboard: 'Dashboard', search: 'Buscar Empresas', leads: 'Meus Leads',
    favorites: 'Favoritos', hunt: 'Modo Caça', messages: 'Templates',
    history: 'Histórico', stats: 'Estatísticas', settings: 'Configurações',
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 md:hidden"
      style={{ background: 'rgba(14,13,11,0.95)', borderBottom: '1px solid rgba(255,251,240,0.05)', backdropFilter: 'blur(12px)' }}>
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{ color: 'var(--text-2)' }}
        className="transition-opacity hover:opacity-70"
      >
        <Menu className="w-5 h-5" />
      </button>
      <span className="font-display text-sm" style={{ color: 'var(--text-1)', letterSpacing: '0.04em' }}>
        {pageLabels[currentPage] || 'LeadMap'}
      </span>
      <div className="w-5 h-5 flex items-center justify-center" style={{ border: '1px solid rgba(196,168,106,0.3)', borderRadius: '4px' }}>
        <MapPin className="w-3 h-3" style={{ color: 'var(--gold)' }} />
      </div>
    </div>
  );
}
