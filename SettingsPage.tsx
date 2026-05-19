import { useState } from 'react';
import { User, Bell, Key, Crown, Check, Eye, EyeOff, ExternalLink, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getApiKey, saveApiKey } from '../utils/googlePlaces';

export function SettingsPage() {
  const { user, logout, toast, setCurrentPage } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [apiKey, setApiKey] = useState(getApiKey());
  const [showKey, setShowKey] = useState(false);
  const [notifMessages, setNotifMessages] = useState(true);
  const [notifGoals, setNotifGoals] = useState(false);

  const handleSaveProfile = () => toast('Perfil salvo!');

  const handleSaveApiKey = () => {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      toast('Cole sua chave antes de salvar.', 'error');
      return;
    }
    if (!trimmed.startsWith('AIza')) {
      toast('Chave inválida — deve começar com "AIza".', 'error');
      return;
    }
    saveApiKey(trimmed);
    toast('Chave salva! Você já pode buscar leads.');
  };

  const hasKey = !!getApiKey();

  return (
    <div className="space-y-5 max-w-2xl animate-fade-in-up">
      {/* Header */}
      <div className="pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--text-3)' }}>Sistema</p>
        <h1 className="font-display text-3xl" style={{ color: 'var(--text-1)', fontWeight: 300 }}>Configurações</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Conta, API e preferências</p>
      </div>

      {/* ── Google Maps API Key ──────────────────────────────── */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(196,168,106,0.08)', border: '1px solid rgba(196,168,106,0.18)' }}>
              <Key className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
            </div>
            <div>
              <h2 className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Google Maps API Key</h2>
              <p className="text-xs" style={{ color: 'var(--text-3)' }}>Necessária para buscar empresas reais</p>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-full ${
            hasKey
              ? 'badge-medium'
              : 'badge-cold'
          }`}>
            {hasKey ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
            {hasKey ? 'Configurada' : 'Não configurada'}
          </div>
        </div>

        {/* How to get key */}
        <div className="rounded-lg p-4 text-xs space-y-1.5"
          style={{ background: 'rgba(196,168,106,0.04)', border: '1px solid rgba(196,168,106,0.10)' }}>
          <p className="font-medium mb-2" style={{ color: 'var(--gold)' }}>Como obter sua chave gratuita:</p>
          <p style={{ color: 'var(--text-2)' }}>1. Acesse <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--gold)' }}>console.cloud.google.com</a></p>
          <p style={{ color: 'var(--text-2)' }}>2. Crie um projeto → <strong>APIs & Services → Library</strong></p>
          <p style={{ color: 'var(--text-2)' }}>3. Ative <strong>Places API</strong></p>
          <p style={{ color: 'var(--text-2)' }}>4. <strong>Credentials → Create → API Key</strong> → copie</p>
          <p style={{ color: 'var(--text-2)' }}>5. Cole abaixo e salve — o Google dá <strong>$200 grátis/mês</strong></p>
          <p className="mt-2" style={{ color: 'var(--text-3)' }}>
            Restrinja a chave em <em>Key restrictions → HTTP referrers</em> →{' '}
            <code className="px-1 rounded text-xs" style={{ background: 'rgba(255,251,240,0.06)' }}>
              testeclaudeia.netlify.app/*
            </code>
          </p>
        </div>

        {/* Key input */}
        <div>
          <label className="block text-xs mb-1.5" style={{ color: 'var(--text-3)' }}>
            Sua chave da API (começa com "AIza...")
          </label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="input-dark w-full px-4 py-2.5 rounded-lg pr-10 text-sm font-mono"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-3)' }}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button onClick={handleSaveApiKey} className="btn-primary w-full py-2.5 rounded-lg">
          Salvar chave e ativar busca
        </button>

        {hasKey && (
          <button
            onClick={() => { setApiKey(''); saveApiKey(''); toast('Chave removida.', 'info'); }}
            className="w-full text-xs py-2 transition-opacity hover:opacity-70 text-center"
            style={{ color: 'var(--text-3)' }}
          >
            Remover chave salva
          </button>
        )}
      </div>

      {/* ── Perfil ───────────────────────────────────────────── */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(255,251,240,0.04)', border: '1px solid var(--border-md)' }}>
            <User className="w-3.5 h-3.5" style={{ color: 'var(--text-2)' }} />
          </div>
          <h2 className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Perfil</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium"
            style={{ background: 'rgba(196,168,106,0.10)', border: '1px solid rgba(196,168,106,0.20)', color: 'var(--gold)' }}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>{user?.name}</p>
            <p className="text-xs" style={{ color: 'var(--text-3)' }}>{user?.email}</p>
          </div>
        </div>

        <div className="grid gap-3">
          <div>
            <label className="block text-xs mb-1.5" style={{ color: 'var(--text-3)' }}>Nome</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              className="input-dark w-full px-4 py-2.5 rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs mb-1.5" style={{ color: 'var(--text-3)' }}>E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="input-dark w-full px-4 py-2.5 rounded-lg text-sm" />
          </div>
        </div>

        <button onClick={handleSaveProfile} className="btn-ghost px-4 py-2.5 rounded-lg text-sm">
          Salvar perfil
        </button>
      </div>

      {/* ── Notificações ─────────────────────────────────────── */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(255,251,240,0.04)', border: '1px solid var(--border-md)' }}>
            <Bell className="w-3.5 h-3.5" style={{ color: 'var(--text-2)' }} />
          </div>
          <h2 className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Notificações</h2>
        </div>

        {[
          { label: 'Alertas de mensagens', sub: 'Quando um lead responder', value: notifMessages, set: setNotifMessages },
          { label: 'Metas atingidas', sub: 'Progresso semanal', value: notifGoals, set: setNotifGoals },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: 'var(--text-1)' }}>{item.label}</p>
              <p className="text-xs" style={{ color: 'var(--text-3)' }}>{item.sub}</p>
            </div>
            <button
              onClick={() => item.set(!item.value)}
              className="w-10 h-5 rounded-full transition-all duration-200 relative flex-shrink-0"
              style={{ background: item.value ? 'var(--gold)' : 'rgba(255,251,240,0.08)' }}
            >
              <div className="w-4 h-4 rounded-full absolute top-0.5 transition-all duration-200"
                style={{
                  background: '#0e0d0b',
                  left: item.value ? 'calc(100% - 18px)' : '2px',
                }} />
            </button>
          </div>
        ))}
      </div>

      {/* ── Plano ────────────────────────────────────────────── */}
      {user?.plan === 'free' && (
        <div className="glass-card rounded-xl p-6"
          style={{ borderColor: 'rgba(196,168,106,0.18)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(196,168,106,0.08)', border: '1px solid rgba(196,168,106,0.18)' }}>
                <Crown className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Plano Gratuito</p>
                <p className="text-xs" style={{ color: 'var(--text-3)' }}>{user.trialDaysLeft} dias restantes</p>
              </div>
            </div>
            <button onClick={() => setCurrentPage('upgrade')} className="btn-primary px-4 py-2 rounded-lg text-xs">
              Assinar — R$9,99/mês
            </button>
          </div>
        </div>
      )}

      {/* Logout */}
      <button
        onClick={logout}
        className="w-full py-3 rounded-xl text-sm transition-all duration-200"
        style={{ border: '1px solid rgba(194,96,96,0.16)', color: '#c06060', background: 'rgba(194,96,96,0.04)' }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(194,96,96,0.08)'}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(194,96,96,0.04)'}
      >
        Sair da conta
      </button>
    </div>
  );
}
