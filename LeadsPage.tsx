import { useState } from 'react';
import { Search, Filter, Heart, Star, Globe, MapPin, MessageSquare, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Lead, LeadStatus } from '../types';
import { LeadModal } from '../components/leads/LeadModal';
import Papa from 'papaparse';

const statusLabels: Record<LeadStatus, string> = {
  new: 'Novo',
  sent: 'Enviado',
  replied: 'Respondeu',
  interested: 'Interessado',
  client: 'Cliente',
  no_interest: 'Sem interesse',
};

const statusColors: Record<LeadStatus, string> = {
  new: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  sent: 'status-sent',
  replied: 'status-replied',
  interested: 'status-interested',
  client: 'status-client',
  no_interest: 'status-no-interest',
};

export function LeadsPage() {
  const { leads, toggleFavorite, updateLeadStatus, setSelectedLead, user } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<LeadStatus | 'all'>('all');
  const [filterScore, setFilterScore] = useState<'all' | 'hot' | 'medium' | 'cold'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'score'>('score');

  const filtered = leads.filter(l => {
    const matchSearch = search === '' ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase()) ||
      l.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    const matchScore = filterScore === 'all' || l.score === filterScore;
    return matchSearch && matchStatus && matchScore;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'score') {
      const order = { hot: 0, medium: 1, cold: 2 };
      return order[a.score] - order[b.score];
    }
    return a.name.localeCompare(b.name);
  });

  const exportCSV = () => {
    if (user?.plan === 'free') {
      alert('Exportação disponível no plano Premium (R$9,99/mês)');
      return;
    }
    const csv = Papa.unparse(filtered.map(l => ({
      Nome: l.name,
      Categoria: l.category,
      Cidade: l.city,
      Telefone: l.phone || '',
      Site: l.website || 'Sem site',
      Instagram: l.instagram || 'Sem Instagram',
      Avaliação: l.rating,
      Reviews: l.reviewCount,
      Score: l.scoreLabel,
      Oportunidade: l.opportunity,
      Status: statusLabels[l.status],
    })));
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leadmap_leads.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Meus Leads</h1>
          <p className="text-slate-400 text-sm mt-1">{leads.length} leads salvos · {leads.filter(l => l.score === 'hot').length} quentes</p>
        </div>
        <button
          onClick={exportCSV}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
            user?.plan === 'premium'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15'
              : 'bg-white/3 border-white/10 text-slate-500 hover:border-white/20'
          }`}
        >
          <Download className="w-4 h-4" />
          Exportar CSV
          {user?.plan === 'free' && <span className="text-xs bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded ml-1">PRO</span>}
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card border border-white/5 rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar lead por nome, cidade, categoria..."
              className="input-dark w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as LeadStatus | 'all')}
              className="input-dark px-3 py-2.5 rounded-xl text-sm pr-8 cursor-pointer"
            >
              <option value="all">Todos os status</option>
              {(Object.keys(statusLabels) as LeadStatus[]).map(s => (
                <option key={s} value={s}>{statusLabels[s]}</option>
              ))}
            </select>

            <select
              value={filterScore}
              onChange={e => setFilterScore(e.target.value as any)}
              className="input-dark px-3 py-2.5 rounded-xl text-sm pr-8 cursor-pointer"
            >
              <option value="all">Todos os scores</option>
              <option value="hot">🔥 Quentes</option>
              <option value="medium">⚡ Médios</option>
              <option value="cold">❄️ Frios</option>
            </select>

            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="input-dark px-3 py-2.5 rounded-xl text-sm pr-8 cursor-pointer"
            >
              <option value="score">Ordenar por score</option>
              <option value="rating">Ordenar por avaliação</option>
              <option value="name">Ordenar por nome</option>
            </select>
          </div>
        </div>

        {/* Score filter chips */}
        <div className="flex gap-2 flex-wrap">
          {[
            { value: 'all', label: 'Todos', count: leads.length },
            { value: 'hot', label: '🔥 Quentes', count: leads.filter(l => l.score === 'hot').length },
            { value: 'medium', label: '⚡ Médios', count: leads.filter(l => l.score === 'medium').length },
            { value: 'cold', label: '❄️ Frios', count: leads.filter(l => l.score === 'cold').length },
          ].map(chip => (
            <button
              key={chip.value}
              onClick={() => setFilterScore(chip.value as any)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                filterScore === chip.value
                  ? 'bg-violet-500/15 border-violet-500/30 text-violet-300'
                  : 'bg-white/3 border-white/8 text-slate-400 hover:border-white/15'
              }`}
            >
              {chip.label} <span className="opacity-60">({chip.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full lead-table">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Empresa</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Score</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">Digital</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">Avaliação</th>
                <th className="text-left px-4 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3.5 text-xs font-medium text-slate-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(lead => (
                <LeadTableRow
                  key={lead.id}
                  lead={lead}
                  onToggleFavorite={() => toggleFavorite(lead.id)}
                  onStatusChange={(s) => updateLeadStatus(lead.id, s)}
                  onClick={() => setSelectedLead(lead)}
                />
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Filter className="w-10 h-10 text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500">Nenhum lead encontrado com esses filtros</p>
          </div>
        )}
      </div>

      <LeadModal />
    </div>
  );
}

function LeadTableRow({ lead, onToggleFavorite, onStatusChange, onClick }: {
  lead: Lead;
  onToggleFavorite: () => void;
  onStatusChange: (s: LeadStatus) => void;
  onClick: () => void;
}) {
  const whatsappUrl = lead.whatsapp
    ? `https://wa.me/${lead.whatsapp}?text=${encodeURIComponent(`Olá ${lead.name}!`)}`
    : '#';

  return (
    <tr
      className="border-b border-white/3 hover:bg-white/2 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm ${
            lead.score === 'hot' ? 'bg-red-500/15 text-red-400' :
            lead.score === 'medium' ? 'bg-amber-500/15 text-amber-400' :
            'bg-blue-500/15 text-blue-400'
          }`}>
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-white text-sm font-medium">{lead.name}</p>
            <p className="text-slate-500 text-xs">{lead.category} · {lead.city}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4 hidden md:table-cell">
        <span className={`text-xs px-2.5 py-1 rounded-full ${
          lead.score === 'hot' ? 'badge-hot' :
          lead.score === 'medium' ? 'badge-medium' : 'badge-cold'
        }`}>
          {lead.scoreLabel}
        </span>
      </td>
      <td className="px-4 py-4 hidden lg:table-cell">
        <div className="flex gap-1.5">
          {!lead.hasWebsite && (
            <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded-full flex items-center gap-1">
              <Globe className="w-2.5 h-2.5" /> Sem site
            </span>
          )}
          {!lead.hasInstagram && (
            <span className="text-xs bg-pink-500/10 text-pink-400 border border-pink-500/20 px-1.5 py-0.5 rounded-full">
              📸 Sem IG
            </span>
          )}
          {lead.hasWebsite && lead.hasInstagram && (
            <span className="text-xs text-slate-500">Ativo</span>
          )}
        </div>
      </td>
      <td className="px-4 py-4 hidden md:table-cell">
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-white text-sm">{lead.rating}</span>
          <span className="text-slate-600 text-xs">({lead.reviewCount})</span>
        </div>
      </td>
      <td className="px-4 py-4" onClick={e => e.stopPropagation()}>
        <select
          value={lead.status}
          onChange={e => onStatusChange(e.target.value as LeadStatus)}
          className={`text-xs px-2 py-1 rounded-full border cursor-pointer bg-transparent ${statusColors[lead.status]}`}
        >
          {(Object.keys(statusLabels) as LeadStatus[]).map(s => (
            <option key={s} value={s} className="bg-[#0d1220] text-white">
              {statusLabels[s]}
            </option>
          ))}
        </select>
      </td>
      <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onToggleFavorite}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
              lead.isFavorite ? 'text-red-400' : 'text-slate-600 hover:text-red-400'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${lead.isFavorite ? 'fill-red-400' : ''}`} />
          </button>
          {lead.whatsapp && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </td>
    </tr>
  );
}
