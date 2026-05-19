import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  MessageSquare, TrendingUp, Star, Zap, Target,
  ArrowUpRight, Clock, Crown, ChevronRight, MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockStats, mockGoals, chartData, nicheStatsData } from '../data/mockLeads';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 text-xs" style={{ background: 'var(--surface-2)', border: '1px solid var(--border-md)', borderRadius: '8px' }}>
        <p className="mb-1" style={{ color: 'var(--text-3)' }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="font-medium">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  const { leads, user, setCurrentPage } = useApp();
  const stats = mockStats;
  const goals = mockGoals;

  const hotLeads = leads.filter(l => l.score === 'hot').length;
  const clientLeads = leads.filter(l => l.status === 'client').length;
  const sentLeads = leads.filter(l => ['sent', 'replied', 'interested', 'client'].includes(l.status)).length;

  const statCards = [
    {
      label: 'Mensagens Enviadas',
      value: stats.messagesSentToday,
      sub: 'hoje',
      icon: <MessageSquare className="w-4 h-4" />,
      trend: '+0% vs ontem',
    },
    {
      label: 'Taxa de Resposta',
      value: `${stats.responseRate}%`,
      sub: 'este mês',
      icon: <TrendingUp className="w-4 h-4" />,
      trend: '—',
    },
    {
      label: 'Leads Quentes',
      value: hotLeads,
      sub: 'detectados',
      icon: <Target className="w-4 h-4" />,
      trend: 'Prontos para contato',
    },
    {
      label: 'Clientes Fechados',
      value: clientLeads,
      sub: 'total',
      icon: <Star className="w-4 h-4" />,
      trend: 'Este mês',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div>
          <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--text-3)' }}>Painel Principal</p>
          <h1 className="font-display text-3xl" style={{ color: 'var(--text-1)', fontWeight: 300 }}>
            Olá, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Seu resumo de prospecção local</p>
        </div>
        <div className="flex items-center gap-3">
          {user?.plan === 'free' && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{ background: 'rgba(196,168,106,0.06)', border: '1px solid rgba(196,168,106,0.14)' }}>
              <Clock className="w-3.5 h-3.5" style={{ color: 'var(--gold)' }} />
              <span className="text-xs" style={{ color: 'var(--gold)' }}>{user.trialDaysLeft} dias grátis</span>
            </div>
          )}
          <button
            onClick={() => setCurrentPage('search')}
            className="btn-primary px-4 py-2.5 rounded-lg flex items-center gap-2"
          >
            <Zap className="w-3.5 h-3.5" />
            Buscar Leads
          </button>
        </div>
      </div>

      {/* Trial banner */}
      {user?.plan === 'free' && user.trialDaysLeft <= 2 && (
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl"
          style={{ background: 'rgba(196,168,106,0.06)', border: '1px solid rgba(196,168,106,0.18)' }}>
          <div className="flex items-center gap-3">
            <Crown className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--gold)' }} />
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Período grátis encerra em {user.trialDaysLeft} dias</p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-2)' }}>Assine por R$9,99/mês para manter o acesso completo</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('upgrade')}
            className="btn-primary px-4 py-2 rounded-lg whitespace-nowrap flex-shrink-0"
          >
            Assinar Agora
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card, i) => (
          <div key={i} className="glass-card card-hover rounded-xl p-5" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(196,168,106,0.08)', border: '1px solid rgba(196,168,106,0.14)', color: 'var(--gold)' }}>
                {card.icon}
              </div>
              <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--text-3)' }} />
            </div>
            <p className="font-display text-2xl" style={{ color: 'var(--text-1)', fontWeight: 300 }}>{card.value}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-3)' }}>{card.label}</p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-3)' }}>{card.trend}</p>
          </div>
        ))}
      </div>

      {/* Chart + Goals */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Area chart */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg" style={{ color: 'var(--text-1)', fontWeight: 400 }}>Atividade da Semana</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>Mensagens enviadas vs respostas</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold)' }} />
                <span style={{ color: 'var(--text-2)' }}>Enviadas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--green)' }} />
                <span style={{ color: 'var(--text-2)' }}>Respostas</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMensagens" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c4a86a" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#c4a86a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRespostas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5e9a72" stopOpacity={0.20} />
                  <stop offset="95%" stopColor="#5e9a72" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,251,240,0.04)" />
              <XAxis dataKey="name" tick={{ fill: '#635e58', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#635e58', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="mensagens" name="Enviadas" stroke="#c4a86a" strokeWidth={1.5} fill="url(#colorMensagens)" />
              <Area type="monotone" dataKey="respostas" name="Respostas" stroke="#5e9a72" strokeWidth={1.5} fill="url(#colorRespostas)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Goals */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg" style={{ color: 'var(--text-1)', fontWeight: 400 }}>Minhas Metas</h2>
            <Target className="w-4 h-4" style={{ color: 'var(--text-3)' }} />
          </div>
          <div className="space-y-5">
            {goals.map(goal => {
              const pct = Math.min((goal.current / goal.target) * 100, 100);
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs" style={{ color: 'var(--text-2)' }}>{goal.label}</span>
                    <span className="text-xs font-mono" style={{ color: 'var(--text-3)' }}>{goal.current}/{goal.target}</span>
                  </div>
                  <div className="h-px rounded-full overflow-hidden" style={{ background: 'rgba(255,251,240,0.06)' }}>
                    <div className="progress-bar h-full" style={{ width: `${pct}%`, height: '1px' }} />
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-3)' }}>{pct.toFixed(0)}% concluído</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="text-xs mb-3 tracking-widest uppercase" style={{ color: 'var(--text-3)' }}>Leads por status</p>
            <div className="space-y-2">
              {[
                { label: 'Novos', value: leads.filter(l => l.status === 'new').length },
                { label: 'Contatados', value: sentLeads },
                { label: 'Interessados', value: leads.filter(l => l.status === 'interested').length },
                { label: 'Clientes', value: clientLeads },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: 'var(--text-2)' }}>{s.label}</span>
                  <span className="text-xs font-medium" style={{ color: 'var(--text-1)' }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Niche stats + Recent leads */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Niche chart */}
        <div className="glass-card rounded-xl p-6">
          <div className="mb-6">
            <h2 className="font-display text-lg" style={{ color: 'var(--text-1)', fontWeight: 400 }}>Taxa de Resposta por Nicho</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>% de leads que responderam</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={nicheStatsData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,251,240,0.04)" vertical={false} />
              <XAxis dataKey="nicho" tick={{ fill: '#635e58', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#635e58', fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="taxa" name="Taxa %" fill="#c4a86a" radius={[3, 3, 0, 0]} fillOpacity={0.55} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent leads */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg" style={{ color: 'var(--text-1)', fontWeight: 400 }}>Leads Recentes</h2>
            <button
              onClick={() => setCurrentPage('leads')}
              className="text-xs flex items-center gap-1 transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-3)' }}
            >
              Ver todos <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {leads.slice(0, 5).map(lead => (
              <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg transition-all duration-200"
                style={{ border: '1px solid var(--border)' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-md)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
              >
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{
                    background: lead.score === 'hot' ? 'var(--red)' : lead.score === 'medium' ? 'var(--amber)' : '#7a90a8'
                  }} />
                  <div>
                    <p className="text-sm" style={{ color: 'var(--text-1)' }}>{lead.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-3)' }}>{lead.category} · {lead.city}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    lead.score === 'hot' ? 'badge-hot' : lead.score === 'medium' ? 'badge-medium' : 'badge-cold'
                  }`}>{lead.scoreLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Buscar Leads', sub: 'Google Maps', icon: <Zap className="w-4 h-4" />, page: 'search' },
          { label: 'Modo Caça', sub: 'Prospecção rápida', icon: <Target className="w-4 h-4" />, page: 'hunt' },
          { label: 'Templates', sub: 'Mensagens prontas', icon: <MessageSquare className="w-4 h-4" />, page: 'messages' },
          { label: 'Estatísticas', sub: 'Análise completa', icon: <TrendingUp className="w-4 h-4" />, page: 'stats' },
        ].map((action, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(action.page)}
            className="glass-card card-hover rounded-xl p-4 flex items-center gap-3 text-left transition-all duration-300"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(196,168,106,0.07)', border: '1px solid rgba(196,168,106,0.12)', color: 'var(--gold)' }}>
              {action.icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>{action.label}</p>
              <p className="text-xs" style={{ color: 'var(--text-3)' }}>{action.sub}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
