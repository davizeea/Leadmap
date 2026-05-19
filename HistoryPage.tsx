import { History, MessageSquare, Star, CheckCircle, XCircle, Clock } from 'lucide-react';
import { ReactElement } from 'react';
import { useApp } from '../context/AppContext';
import { LeadStatus } from '../types';

const statusIcon: Record<LeadStatus, ReactElement> = {
  new: <Clock className="w-4 h-4 text-slate-400" />,
  sent: <MessageSquare className="w-4 h-4 text-blue-400" />,
  replied: <CheckCircle className="w-4 h-4 text-emerald-400" />,
  interested: <Star className="w-4 h-4 text-violet-400" />,
  client: <CheckCircle className="w-4 h-4 text-amber-400" />,
  no_interest: <XCircle className="w-4 h-4 text-red-400" />,
};

const statusLabels: Record<LeadStatus, string> = {
  new: 'Novo',
  sent: 'Mensagem enviada',
  replied: 'Respondeu',
  interested: 'Interessado',
  client: 'Fechou contrato',
  no_interest: 'Sem interesse',
};

export function HistoryPage() {
  const { leads } = useApp();
  const contacted = leads.filter(l => l.status !== 'new').sort((a, b) =>
    new Date(b.contactedAt || b.createdAt).getTime() - new Date(a.contactedAt || a.createdAt).getTime()
  );

  if (contacted.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Histórico</h1>
          <p className="text-slate-400 text-sm mt-1">Registro de todos os contatos realizados</p>
        </div>
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <History className="w-8 h-8 text-violet-400" />
          </div>
          <p className="text-white font-medium text-lg">Nenhum contato realizado ainda</p>
          <p className="text-slate-500 text-sm">Use o Modo Caça Leads para prospectar</p>
        </div>
      </div>
    );
  }

  // Group by date
  const grouped: Record<string, typeof contacted> = {};
  contacted.forEach(l => {
    const date = new Date(l.contactedAt || l.createdAt).toLocaleDateString('pt-BR', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
    if (!grouped[date]) grouped[date] = [];
    grouped[date].push(l);
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Histórico</h1>
        <p className="text-slate-400 text-sm mt-1">{contacted.length} contatos realizados</p>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-3">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{date}</p>
              <div className="flex-1 h-px bg-white/5" />
              <span className="text-xs text-slate-600">{items.length} contatos</span>
            </div>
            <div className="space-y-2">
              {items.map(lead => (
                <div key={lead.id} className="glass-card border border-white/5 rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    lead.status === 'client' ? 'bg-amber-500/15' :
                    lead.status === 'replied' || lead.status === 'interested' ? 'bg-emerald-500/15' :
                    lead.status === 'no_interest' ? 'bg-red-500/15' :
                    'bg-blue-500/15'
                  }`}>
                    {statusIcon[lead.status]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white text-sm font-medium">{lead.name}</span>
                      <span className="text-slate-500 text-xs">{lead.category} · {lead.city}</span>
                    </div>
                    <p className="text-slate-400 text-xs mt-0.5">{statusLabels[lead.status]}</p>
                    {lead.notes && (
                      <p className="text-slate-600 text-xs mt-1 truncate">📝 {lead.notes}</p>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      lead.status === 'client' ? 'status-client' :
                      lead.status === 'interested' ? 'status-interested' :
                      lead.status === 'replied' ? 'status-replied' :
                      lead.status === 'no_interest' ? 'status-no-interest' :
                      'status-sent'
                    }`}>
                      {statusLabels[lead.status]}
                    </span>
                    {lead.contactedAt && (
                      <p className="text-slate-600 text-xs mt-1">
                        {new Date(lead.contactedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
