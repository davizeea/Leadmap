import { X, Star, Phone, Globe, MapPin, MessageSquare, Heart, Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LeadStatus } from '../../types';

const statusOptions: { value: LeadStatus; label: string; className: string }[] = [
  { value: 'new', label: 'Novo', className: 'bg-slate-500/20 text-slate-300 border-slate-500/30' },
  { value: 'sent', label: 'Enviado', className: 'status-sent' },
  { value: 'replied', label: 'Respondeu', className: 'status-replied' },
  { value: 'interested', label: 'Interessado', className: 'status-interested' },
  { value: 'client', label: 'Cliente', className: 'status-client' },
  { value: 'no_interest', label: 'Sem interesse', className: 'status-no-interest' },
];

export function LeadModal() {
  const { selectedLead, setSelectedLead, updateLeadStatus, toggleFavorite, toast } = useApp();

  if (!selectedLead) return null;

  const lead = selectedLead;

  const copyPhone = () => {
    if (lead.phone) {
      navigator.clipboard.writeText(lead.phone);
      toast('Telefone copiado!');
    }
  };

  const openWhatsApp = () => {
    const msg = `Olá ${lead.name}! Vi que sua ${lead.category} ainda não possui um site profissional e acredito que isso pode estar fazendo vocês perderem clientes. Posso te mostrar um exemplo feito especialmente para sua ${lead.category}?`;
    const url = `https://wa.me/${lead.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    updateLeadStatus(lead.id, 'sent');
    toast('WhatsApp aberto! Status atualizado.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedLead(null)}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative glass rounded-2xl border border-white/10 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/5">
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
              lead.score === 'hot' ? 'bg-red-500/15 text-red-400' :
              lead.score === 'medium' ? 'bg-amber-500/15 text-amber-400' :
              'bg-blue-500/15 text-blue-400'
            }`}>
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">{lead.name}</h2>
              <p className="text-slate-400 text-sm">{lead.category} · {lead.city}</p>
              <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${
                lead.score === 'hot' ? 'badge-hot' :
                lead.score === 'medium' ? 'badge-medium' : 'badge-cold'
              }`}>{lead.scoreLabel}</span>
            </div>
          </div>
          <button
            onClick={() => setSelectedLead(null)}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Opportunity */}
        <div className="px-6 py-3 bg-violet-500/8 border-b border-violet-500/15">
          <p className="text-violet-300 text-sm font-medium">🎯 {lead.opportunity}</p>
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/3 rounded-xl p-3 border border-white/5">
              <p className="text-slate-500 text-xs mb-1">Avaliação</p>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-white font-semibold">{lead.rating}</span>
                <span className="text-slate-500 text-xs">({lead.reviewCount} avaliações)</span>
              </div>
            </div>
            <div className="bg-white/3 rounded-xl p-3 border border-white/5">
              <p className="text-slate-500 text-xs mb-1">Fotos no Google</p>
              <p className="text-white font-semibold">{lead.photos} fotos</p>
            </div>
          </div>

          {/* Digital presence */}
          <div className="space-y-2">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Presença Digital</p>
            <div className="grid grid-cols-2 gap-2">
              <div className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs ${
                lead.hasWebsite ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}>
                <Globe className="w-4 h-4" />
                {lead.hasWebsite ? (lead.website || 'Tem site') : 'Sem site'}
              </div>
              <div className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs ${
                lead.hasInstagram ? 'bg-pink-500/10 border-pink-500/20 text-pink-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}>
                📸
                {lead.hasInstagram ? (lead.instagram || 'Tem Instagram') : 'Sem Instagram'}
              </div>
            </div>
            {lead.hasInstagram && lead.lastInstagramPost && (
              <p className="text-amber-400 text-xs">⏰ Última postagem: {lead.lastInstagramPost}</p>
            )}
            {lead.hasInstagram && lead.instagramFollowers && (
              <p className="text-slate-500 text-xs">👥 {lead.instagramFollowers} seguidores</p>
            )}
          </div>

          {/* Contact */}
          {lead.phone && (
            <div className="bg-white/3 rounded-xl p-3 border border-white/5">
              <p className="text-slate-500 text-xs mb-2">Contato</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="text-white text-sm font-mono">{lead.phone}</span>
                </div>
                <button
                  onClick={copyPhone}
                  className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  Copiar
                </button>
              </div>
            </div>
          )}

          {/* Address */}
          <div className="bg-white/3 rounded-xl p-3 border border-white/5">
            <p className="text-slate-500 text-xs mb-1">Endereço</p>
            <p className="text-slate-300 text-sm">{lead.address}, {lead.city}</p>
          </div>

          {/* Status */}
          <div>
            <p className="text-slate-400 text-xs font-medium mb-2">Status do Lead</p>
            <div className="flex flex-wrap gap-1.5">
              {statusOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => updateLeadStatus(lead.id, opt.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                    lead.status === opt.value
                      ? opt.className + ' ring-1 ring-current ring-offset-1 ring-offset-transparent'
                      : 'bg-white/3 border-white/10 text-slate-500 hover:border-white/20'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          {lead.notes && (
            <div className="bg-amber-500/8 border border-amber-500/20 rounded-xl p-3">
              <p className="text-amber-400 text-xs font-medium mb-1">📝 Observações</p>
              <p className="text-slate-300 text-sm">{lead.notes}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 flex gap-3">
          <button
            onClick={() => toggleFavorite(lead.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
              lead.isFavorite
                ? 'bg-red-500/15 border-red-500/30 text-red-400'
                : 'bg-white/3 border-white/10 text-slate-400 hover:text-red-400 hover:border-red-500/20'
            }`}
          >
            <Heart className={`w-4 h-4 ${lead.isFavorite ? 'fill-red-400' : ''}`} />
            {lead.isFavorite ? 'Favorito' : 'Favoritar'}
          </button>

          {lead.phone && (
            <button
              onClick={openWhatsApp}
              className="flex-1 whatsapp-btn flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold"
            >
              <MessageSquare className="w-4 h-4" />
              Abrir WhatsApp
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
