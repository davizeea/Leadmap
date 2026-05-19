import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Globe, Users, Target, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { nicheStatsData } from '../data/mockLeads';

const COLORS = ['#7c3aed', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe', '#f5f3ff'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl border border-white/10 px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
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

export function StatsPage() {
  const { leads } = useApp();

  const cityData = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.city] = (acc[l.city] || 0) + 1;
    return acc;
  }, {});

  const cityChartData = Object.entries(cityData)
    .map(([city, count]) => ({ city, leads: count }))
    .sort((a, b) => b.leads - a.leads);

  const noWebsite = leads.filter(l => !l.hasWebsite).length;
  const noInstagram = leads.filter(l => !l.hasInstagram).length;
  const hotLeads = leads.filter(l => l.score === 'hot').length;
  const clientLeads = leads.filter(l => l.status === 'client').length;

  const pieData = [
    { name: 'Sem site', value: noWebsite },
    { name: 'Sem Instagram', value: noInstagram },
    { name: 'Com ambos', value: leads.filter(l => l.hasWebsite && l.hasInstagram).length },
  ];

  const categoryData = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.category] = (acc[l.category] || 0) + 1;
    return acc;
  }, {});

  const categoryChartData = Object.entries(categoryData)
    .map(([cat, count]) => ({ category: cat, leads: count }))
    .sort((a, b) => b.leads - a.leads)
    .slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Estatísticas</h1>
        <p className="text-slate-400 text-sm mt-1">Análise completa dos seus dados de prospecção</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total de Leads', value: leads.length, icon: <Users className="w-5 h-5" />, color: 'text-violet-400', bg: 'from-violet-500/15 to-violet-600/5', border: 'border-violet-500/15' },
          { label: 'Sem Site', value: noWebsite, sub: `${((noWebsite/leads.length)*100).toFixed(0)}% do total`, icon: <Globe className="w-5 h-5" />, color: 'text-red-400', bg: 'from-red-500/15 to-red-600/5', border: 'border-red-500/15' },
          { label: 'Leads Quentes', value: hotLeads, sub: `${((hotLeads/leads.length)*100).toFixed(0)}% do total`, icon: <Target className="w-5 h-5" />, color: 'text-amber-400', bg: 'from-amber-500/15 to-amber-600/5', border: 'border-amber-500/15' },
          { label: 'Clientes Fechados', value: clientLeads, sub: `Taxa ${((clientLeads/leads.length)*100).toFixed(0)}%`, icon: <Zap className="w-5 h-5" />, color: 'text-emerald-400', bg: 'from-emerald-500/15 to-emerald-600/5', border: 'border-emerald-500/15' },
        ].map((card, i) => (
          <div key={i} className={`bg-gradient-to-br ${card.bg} border ${card.border} rounded-2xl p-5`}>
            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${card.color} mb-3`}>
              {card.icon}
            </div>
            <p className="text-2xl font-black text-white">{card.value}</p>
            <p className="text-slate-400 text-xs mt-0.5">{card.label}</p>
            {card.sub && <p className="text-xs mt-1 opacity-60" style={{ color: 'inherit' }}>{card.sub}</p>}
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Niche response rate */}
        <div className="glass-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-1">Taxa de Resposta por Nicho</h2>
          <p className="text-slate-500 text-xs mb-5">Quais nichos respondem mais</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={nicheStatsData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="nicho" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="taxa" name="Taxa de Resposta %" fill="#7c3aed" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="glass-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-1">Presença Digital dos Leads</h2>
          <p className="text-slate-500 text-xs mb-3">Distribuição de oportunidades</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend
                formatter={(value) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{value}</span>}
              />
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* City and Category */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Cities */}
        <div className="glass-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-1">Leads por Cidade</h2>
          <p className="text-slate-500 text-xs mb-5">Cidades com mais oportunidades</p>
          <div className="space-y-3">
            {cityChartData.map((c, i) => (
              <div key={c.city}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-slate-300 text-sm">{c.city}</span>
                  <span className="text-white text-sm font-semibold">{c.leads}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(c.leads / Math.max(...cityChartData.map(x => x.leads))) * 100}%`,
                      background: COLORS[i % COLORS.length]
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="glass-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-1">Leads por Categoria</h2>
          <p className="text-slate-500 text-xs mb-5">Nichos com mais empresas mapeadas</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryChartData} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="category" type="category" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="leads" name="Leads" fill="#a78bfa" radius={[0, 4, 4, 0]} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="glass-card border border-violet-500/15 rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-violet-400" />
          Insights Automáticos
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Melhor nicho para prospectar',
              value: 'Salão de Beleza',
              detail: '41% taxa de resposta média',
              color: 'text-violet-400',
            },
            {
              title: 'Cidade com mais oportunidades',
              value: 'Maringá',
              detail: `${leads.filter(l => l.city === 'Maringá').length} empresas mapeadas`,
              color: 'text-emerald-400',
            },
            {
              title: 'Oportunidade mais comum',
              value: 'Sem site',
              detail: `${((noWebsite/leads.length)*100).toFixed(0)}% dos seus leads`,
              color: 'text-red-400',
            },
          ].map((ins, i) => (
            <div key={i} className="bg-white/3 border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs mb-1">{ins.title}</p>
              <p className={`text-lg font-bold ${ins.color}`}>{ins.value}</p>
              <p className="text-slate-600 text-xs mt-1">{ins.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
