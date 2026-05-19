import { Heart, Star, Globe, MessageSquare, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LeadModal } from '../components/leads/LeadModal';

export function FavoritesPage() {
  const { leads, toggleFavorite, setSelectedLead } = useApp();
  const favorites = leads.filter(l => l.isFavorite);

  if (favorites.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Favoritos</h1>
          <p className="text-slate-400 text-sm mt-1">Seus leads salvos como favoritos</p>
        </div>
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <Heart className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-white font-medium text-lg">Nenhum favorito ainda</p>
          <p className="text-slate-500 text-sm">Clique no ❤️ em qualquer lead para salvar aqui</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Favoritos</h1>
        <p className="text-slate-400 text-sm mt-1">{favorites.length} leads salvos como favoritos</p>
      </div>

      <div className="grid gap-3">
        {favorites.map(lead => (
          <div
            key={lead.id}
            className="glass-card border border-white/5 rounded-2xl p-5 card-hover cursor-pointer"
            onClick={() => setSelectedLead(lead)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  lead.score === 'hot' ? 'bg-red-500/15 text-red-400' :
                  lead.score === 'medium' ? 'bg-amber-500/15 text-amber-400' :
                  'bg-blue-500/15 text-blue-400'
                }`}>
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-semibold">{lead.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      lead.score === 'hot' ? 'badge-hot' :
                      lead.score === 'medium' ? 'badge-medium' : 'badge-cold'
                    }`}>{lead.scoreLabel}</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-0.5">{lead.category} · {lead.city}</p>
                  <p className="text-violet-400 text-xs mt-1">{lead.opportunity}</p>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-slate-300 text-xs">{lead.rating} ({lead.reviewCount})</span>
                    </div>
                    {!lead.hasWebsite && (
                      <span className="text-xs text-red-400 flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Sem site
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                {lead.whatsapp && (
                  <a
                    href={`https://wa.me/${lead.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/20 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}
                <button
                  onClick={() => toggleFavorite(lead.id)}
                  className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20 transition-colors"
                >
                  <Heart className="w-4 h-4 fill-red-400" />
                </button>
              </div>
            </div>
            {lead.notes && (
              <div className="mt-3 pt-3 border-t border-white/5">
                <p className="text-slate-500 text-xs">📝 {lead.notes}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <LeadModal />
    </div>
  );
}
