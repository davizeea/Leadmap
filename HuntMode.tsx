import { useState } from 'react';
import { Zap, Heart, Copy, MessageSquare, Star, Globe, CheckCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockTemplates } from '../data/mockLeads';

export function HuntMode() {
  const { leads, toggleFavorite, markContacted, toast } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState(mockTemplates[0]);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [contacted, setContacted] = useState<string[]>([]);

  const hotLeads = leads.filter(l => l.score === 'hot' && l.status === 'new' && !skipped.includes(l.id));
  const currentLead = hotLeads[currentIndex];

  const buildMessage = (template: typeof mockTemplates[0]) => {
    if (!currentLead) return '';
    return template.content
      .replace(/{nome}/g, currentLead.name)
      .replace(/{nicho}/g, currentLead.category.toLowerCase())
      .replace(/{cidade}/g, currentLead.city);
  };

  const handleNext = () => {
    if (currentIndex < hotLeads.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleSkip = () => {
    if (currentLead) {
      setSkipped(prev => [...prev, currentLead.id]);
      if (currentIndex >= hotLeads.length - 1) setCurrentIndex(0);
    }
  };

  const handleContact = () => {
    if (!currentLead) return;
    const msg = buildMessage(selectedTemplate);
    const url = `https://wa.me/${currentLead.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    markContacted(currentLead.id);
    setContacted(prev => [...prev, currentLead.id]);
    toast('Lead marcado como contatado! ✅');
    handleNext();
  };

  const copyMessage = () => {
    navigator.clipboard.writeText(buildMessage(selectedTemplate));
    toast('Mensagem copiada!');
  };

  if (hotLeads.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-400" />
            Modo Caça Leads
          </h1>
          <p className="text-slate-400 text-sm mt-1">Prospecte leads em modo turbo</p>
        </div>
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Zap className="w-8 h-8 text-amber-400" />
          </div>
          <p className="text-white font-medium text-lg">Nenhum lead quente disponível</p>
          <p className="text-slate-500 text-sm">Faça uma busca para encontrar novos leads</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-400" />
            Modo Caça Leads
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {currentIndex + 1} de {hotLeads.length} leads quentes · {contacted.length} contatados hoje
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-full">
            <CheckCircle className="w-3.5 h-3.5" />
            {contacted.length} feito
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="progress-bar h-full"
          style={{ width: `${((currentIndex + 1) / hotLeads.length) * 100}%` }}
        />
      </div>

      {/* Lead card */}
      <div className="hunt-mode-card rounded-2xl p-6 space-y-5">
        {/* Score + Opportunity */}
        <div className="flex items-start justify-between">
          <div>
            <span className="badge-hot text-xs px-3 py-1 rounded-full">🔥 Lead Quente</span>
            <p className="text-violet-300 text-sm mt-2 font-medium">🎯 {currentLead.opportunity}</p>
          </div>
          <button
            onClick={() => toggleFavorite(currentLead.id)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              currentLead.isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-slate-500 hover:text-red-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${currentLead.isFavorite ? 'fill-red-400' : ''}`} />
          </button>
        </div>

        {/* Company info */}
        <div>
          <h2 className="text-2xl font-black text-white">{currentLead.name}</h2>
          <p className="text-slate-400 text-sm mt-1">{currentLead.category} · {currentLead.address} · {currentLead.city}</p>
          <div className="flex items-center gap-2 mt-2">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-white text-sm">{currentLead.rating}</span>
            <span className="text-slate-500 text-xs">({currentLead.reviewCount} avaliações)</span>
          </div>
        </div>

        {/* Digital presence badges */}
        <div className="flex flex-wrap gap-2">
          {!currentLead.hasWebsite && (
            <span className="text-xs flex items-center gap-1 bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full">
              <Globe className="w-3 h-3" /> Sem site
            </span>
          )}
          {!currentLead.hasInstagram && (
            <span className="text-xs bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2.5 py-1 rounded-full">
              📸 Sem Instagram
            </span>
          )}
          {currentLead.hasInstagram && currentLead.lastInstagramPost && (
            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full">
              ⏰ Último post: {currentLead.lastInstagramPost}
            </span>
          )}
          {currentLead.phone && (
            <span className="text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full">
              📱 {currentLead.phone}
            </span>
          )}
        </div>

        {/* Template selector */}
        <div>
          <label className="block text-xs text-slate-400 mb-2">Template de mensagem</label>
          <div className="flex gap-2 flex-wrap mb-3">
            {mockTemplates.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTemplate(t)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  selectedTemplate.id === t.id
                    ? 'bg-violet-500/15 border-violet-500/30 text-violet-300'
                    : 'bg-white/3 border-white/10 text-slate-400 hover:border-white/20'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* Message preview */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 relative">
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{buildMessage(selectedTemplate)}</p>
            <button
              onClick={copyMessage}
              className="absolute top-3 right-3 text-slate-500 hover:text-violet-400 transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={handleSkip}
            className="flex items-center justify-center gap-2 bg-white/3 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 px-4 py-3 rounded-xl text-sm font-medium transition-all"
          >
            <X className="w-4 h-4" />
            Pular
          </button>
          <button
            onClick={copyMessage}
            className="flex items-center justify-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 hover:bg-violet-500/15 px-4 py-3 rounded-xl text-sm font-medium transition-all"
          >
            <Copy className="w-4 h-4" />
            Copiar
          </button>
          <button
            onClick={handleContact}
            className="flex items-center justify-center gap-2 whatsapp-btn text-white px-4 py-3 rounded-xl text-sm font-semibold"
          >
            <MessageSquare className="w-4 h-4" />
            Enviar
          </button>
        </div>
      </div>

      {/* Remaining leads mini list */}
      <div className="glass-card border border-white/5 rounded-2xl p-5">
        <h3 className="text-white font-medium text-sm mb-3">Próximos leads</h3>
        <div className="space-y-2">
          {hotLeads.slice(currentIndex + 1, currentIndex + 4).map((l, i) => (
            <div key={l.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/2 border border-white/4">
              <span className="text-slate-600 text-xs font-mono w-4">{i + 2}</span>
              <div className="flex-1 min-w-0">
                <p className="text-slate-300 text-sm truncate">{l.name}</p>
                <p className="text-slate-600 text-xs">{l.category} · {l.city}</p>
              </div>
              <span className="badge-hot text-xs px-1.5 py-0.5 rounded-full">🔥</span>
            </div>
          ))}
          {hotLeads.length > currentIndex + 4 && (
            <p className="text-slate-600 text-xs text-center mt-2">+{hotLeads.length - currentIndex - 4} mais leads</p>
          )}
        </div>
      </div>
    </div>
  );
}
