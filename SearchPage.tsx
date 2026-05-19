import { useState } from 'react';
import { Search, MapPin, Sliders, X, Globe, Star, Phone, ExternalLink, Heart, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { nicheOptions, cityOptions } from '../data/mockLeads';
import { Lead } from '../types';
import { LeadModal } from '../components/leads/LeadModal';

export function SearchPage() {
  const { searchLeads, searchResults, isSearching, toggleFavorite, setSelectedLead, setCurrentPage } = useApp();
  const [niche, setNiche] = useState('');
  const [city, setCity] = useState('');
  const [radius, setRadius] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [filterNoWebsite, setFilterNoWebsite] = useState(false);
  const [filterNoInstagram, setFilterNoInstagram] = useState(false);
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [filterMinReviews, setFilterMinReviews] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [nicheOpen, setNicheOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const handleSearch = async () => {
    if (!niche && !city) return;
    setHasSearched(true);
    await searchLeads(niche, city, radius, {
      noWebsite: filterNoWebsite,
      noInstagram: filterNoInstagram,
      minRating: filterMinRating,
      minReviews: filterMinReviews,
    });
  };

  const filteredResults = searchResults.filter(lead => {
    if (filterNoWebsite && lead.hasWebsite) return false;
    if (filterNoInstagram && lead.hasInstagram) return false;
    if (lead.rating < filterMinRating) return false;
    if (lead.reviewCount < filterMinReviews) return false;
    return true;
  });

  const activeFiltersCount = [filterNoWebsite, filterNoInstagram, filterMinRating > 0, filterMinReviews > 0].filter(Boolean).length;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: 'var(--text-3)' }}>Prospecção</p>
        <h1 className="font-display text-3xl" style={{ color: 'var(--text-1)', fontWeight: 300 }}>Buscar Empresas</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Encontre empresas locais com oportunidades de serviços digitais</p>
      </div>

      {/* Search bar */}
      <div className="glass-card rounded-xl p-5 space-y-5">
        <div className="grid md:grid-cols-3 gap-3">
          {/* Niche */}
          <div className="relative">
            <label className="block text-xs mb-1.5 tracking-wide" style={{ color: 'var(--text-3)' }}>Nicho / Segmento</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-3)' }} />
              <input
                type="text"
                value={niche}
                onChange={e => { setNiche(e.target.value); setNicheOpen(true); }}
                onFocus={() => setNicheOpen(true)}
                placeholder="Ex: barbearia, restaurante..."
                className="input-dark w-full pl-9 pr-4 py-2.5 rounded-lg text-sm"
              />
              {nicheOpen && niche && (
                <div className="absolute top-full mt-1 left-0 right-0 z-20 max-h-48 overflow-y-auto rounded-lg"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border-md)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                  {nicheOptions.filter(n => n.toLowerCase().includes(niche.toLowerCase())).map(n => (
                    <button
                      key={n}
                      onClick={() => { setNiche(n); setNicheOpen(false); }}
                      className="w-full text-left px-3 py-2 text-sm transition-colors"
                      style={{ color: 'var(--text-2)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,251,240,0.03)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* City */}
          <div className="relative">
            <label className="block text-xs mb-1.5 tracking-wide" style={{ color: 'var(--text-3)' }}>Cidade</label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 z-10" style={{ color: 'var(--text-3)' }} />
              <input
                type="text"
                value={city}
                onChange={e => { setCity(e.target.value); setCityOpen(true); }}
                onFocus={() => setCityOpen(true)}
                placeholder="Ex: Maringá, São Paulo..."
                className="input-dark w-full pl-9 pr-4 py-2.5 rounded-lg text-sm"
              />
              {cityOpen && city && (
                <div className="absolute top-full mt-1 left-0 right-0 z-20 max-h-48 overflow-y-auto rounded-lg"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border-md)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                  {cityOptions.filter(c => c.toLowerCase().includes(city.toLowerCase())).slice(0, 40).map(c => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); setCityOpen(false); }}
                      className="w-full text-left px-3 py-2 text-sm transition-colors"
                      style={{ color: 'var(--text-2)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,251,240,0.03)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Radius */}
          <div>
            <label className="block text-xs mb-1.5 tracking-wide" style={{ color: 'var(--text-3)' }}>
              Raio: <span style={{ color: 'var(--gold)' }}>{radius} km</span>
            </label>
            <input
              type="range" min={1} max={50} value={radius}
              onChange={e => setRadius(Number(e.target.value))}
              className="w-full mt-3"
            />
            <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-3)' }}>
              <span>1km</span><span>50km</span>
            </div>
          </div>
        </div>

        {/* Filters toggle + search button */}
        <div className="flex items-center justify-between flex-wrap gap-3" style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg transition-all"
            style={{
              color: showFilters || activeFiltersCount > 0 ? 'var(--gold)' : 'var(--text-2)',
              border: `1px solid ${showFilters || activeFiltersCount > 0 ? 'rgba(196,168,106,0.22)' : 'var(--border)'}`,
              background: showFilters || activeFiltersCount > 0 ? 'rgba(196,168,106,0.06)' : 'transparent',
            }}
          >
            <Sliders className="w-3.5 h-3.5" />
            Filtros Avançados
            {activeFiltersCount > 0 && (
              <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: 'var(--gold)', color: '#0e0d0b', fontSize: '10px' }}>{activeFiltersCount}</span>
            )}
            <ChevronDown className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          <button
            onClick={handleSearch}
            disabled={(!niche && !city) || isSearching}
            className="btn-primary px-5 py-2.5 rounded-lg flex items-center gap-2"
          >
            {isSearching ? (
              <>
                <div className="w-3.5 h-3.5 border border-[#0e0d0b]/30 border-t-[#0e0d0b] rounded-full animate-spin" />
                Buscando...
              </>
            ) : (
              <>
                <Search className="w-3.5 h-3.5" />
                Buscar Agora
              </>
            )}
          </button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
            {[
              { label: 'Sem site', value: filterNoWebsite, toggle: () => setFilterNoWebsite(!filterNoWebsite) },
              { label: 'Sem Instagram', value: filterNoInstagram, toggle: () => setFilterNoInstagram(!filterNoInstagram) },
            ].map((f, i) => (
              <label key={i} className="flex items-center gap-2 cursor-pointer group">
                <div
                  onClick={f.toggle}
                  className="w-4 h-4 rounded flex items-center justify-center transition-all flex-shrink-0"
                  style={{
                    border: f.value ? '1px solid var(--gold)' : '1px solid var(--border-md)',
                    background: f.value ? 'var(--gold-dim)' : 'transparent',
                  }}
                >
                  {f.value && <X className="w-2.5 h-2.5" style={{ color: 'var(--gold)' }} />}
                </div>
                <span className="text-xs transition-colors" style={{ color: 'var(--text-2)' }}>{f.label}</span>
              </label>
            ))}

            <div>
              <label className="block text-xs mb-1" style={{ color: 'var(--text-3)' }}>
                Nota mínima: {filterMinRating > 0 ? filterMinRating : 'Qualquer'}
              </label>
              <input type="range" min={0} max={5} step={0.5} value={filterMinRating}
                onChange={e => setFilterMinRating(Number(e.target.value))} className="w-full" />
            </div>

            <div>
              <label className="block text-xs mb-1" style={{ color: 'var(--text-3)' }}>
                Mín. avaliações: {filterMinReviews}
              </label>
              <input type="range" min={0} max={200} step={10} value={filterMinReviews}
                onChange={e => setFilterMinReviews(Number(e.target.value))} className="w-full" />
            </div>
          </div>
        )}
      </div>

      {/* Loading state */}
      {isSearching && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="relative w-12 h-12">
            <div className="w-12 h-12 rounded-full" style={{ border: '1px solid var(--border)' }} />
            <div className="w-12 h-12 rounded-full border-t absolute inset-0 animate-spin" style={{ borderColor: 'transparent', borderTopColor: 'var(--gold)' }} />
            <MapPin className="w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ color: 'var(--gold)' }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>Buscando no Google Maps...</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-3)' }}>Analisando presença digital</p>
          </div>
        </div>
      )}

      {/* Results */}
      {!isSearching && hasSearched && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-xl" style={{ color: 'var(--text-1)', fontWeight: 400 }}>
                {filteredResults.length} empresas encontradas
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
                {filteredResults.filter(l => l.score === 'hot').length} leads quentes ·{' '}
                {filteredResults.filter(l => !l.hasWebsite).length} sem site
              </p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="badge-hot flex items-center gap-1 px-2 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--red)' }} />
                Quente: {filteredResults.filter(l => l.score === 'hot').length}
              </span>
              <span className="badge-medium flex items-center gap-1 px-2 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--amber)' }} />
                Médio: {filteredResults.filter(l => l.score === 'medium').length}
              </span>
            </div>
          </div>

          <div className="grid gap-2">
            {filteredResults.map(lead => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onToggleFavorite={() => toggleFavorite(lead.id)}
                onClick={() => setSelectedLead(lead)}
                onContact={() => setCurrentPage('messages')}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!isSearching && !hasSearched && (
        <div className="flex flex-col items-center justify-center py-20 gap-5">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center"
            style={{ border: '1px solid var(--border-hi)', background: 'var(--gold-glow)' }}>
            <MapPin className="w-6 h-6" style={{ color: 'var(--gold)' }} />
          </div>
          <div className="text-center">
            <p className="font-display text-xl" style={{ color: 'var(--text-1)', fontWeight: 400 }}>Comece sua busca</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-3)' }}>Digite um nicho e cidade para encontrar leads</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {['academias em Maringá', 'barbearias em Londrina', 'restaurantes em Curitiba'].map(q => (
              <button
                key={q}
                onClick={() => {
                  const [n, , c] = q.split(' ');
                  setNiche(n); setCity(c);
                }}
                className="text-xs px-3 py-1.5 rounded-full transition-all duration-200"
                style={{ color: 'var(--text-2)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hi)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <LeadModal />
    </div>
  );
}

function LeadCard({ lead, onToggleFavorite, onClick, onContact }: {
  lead: Lead;
  onToggleFavorite: () => void;
  onClick: () => void;
  onContact: () => void;
}) {
  const whatsappUrl = `https://wa.me/${lead.whatsapp}?text=Olá ${encodeURIComponent(lead.name)}!`;

  return (
    <div
      className="glass-card card-hover rounded-xl p-4 cursor-pointer transition-all duration-300"
      onClick={onClick}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Left */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{
              background: lead.score === 'hot' ? 'rgba(194,96,96,0.10)' : lead.score === 'medium' ? 'rgba(196,154,69,0.10)' : 'rgba(90,110,140,0.10)',
              border: `1px solid ${lead.score === 'hot' ? 'rgba(194,96,96,0.20)' : lead.score === 'medium' ? 'rgba(196,154,69,0.20)' : 'rgba(90,110,140,0.16)'}`,
              color: lead.score === 'hot' ? 'var(--red)' : lead.score === 'medium' ? 'var(--amber)' : '#7a90a8',
            }}>
            <MapPin className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>{lead.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                lead.score === 'hot' ? 'badge-hot' : lead.score === 'medium' ? 'badge-medium' : 'badge-cold'
              }`}>{lead.scoreLabel}</span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{lead.category} · {lead.address} · {lead.city}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--gold)', opacity: 0.8 }}>{lead.opportunity}</p>
          </div>
        </div>

        {/* Center badges */}
        <div className="flex flex-wrap gap-1.5 md:justify-center">
          {!lead.hasWebsite && (
            <span className="text-xs flex items-center gap-1 px-2 py-1 rounded-full"
              style={{ background: 'rgba(194,96,96,0.08)', border: '1px solid rgba(194,96,96,0.16)', color: '#e08080' }}>
              <Globe className="w-3 h-3" /> Sem site
            </span>
          )}
          {!lead.hasInstagram && (
            <span className="text-xs flex items-center gap-1 px-2 py-1 rounded-full"
              style={{ background: 'rgba(180,120,150,0.08)', border: '1px solid rgba(180,120,150,0.16)', color: '#c48090' }}>
              📸 Sem Insta
            </span>
          )}
          {lead.hasInstagram && lead.lastInstagramPost && (
            <span className="text-xs flex items-center gap-1 px-2 py-1 rounded-full badge-medium">
              ⏰ {lead.lastInstagramPost}
            </span>
          )}
          <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full"
            style={{ background: 'rgba(255,251,240,0.04)', border: '1px solid var(--border)', color: 'var(--text-2)' }}>
            <Star className="w-3 h-3" style={{ color: 'var(--amber)' }} />
            {lead.rating} ({lead.reviewCount})
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0" onClick={e => e.stopPropagation()}>
          <button
            onClick={onToggleFavorite}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              background: lead.isFavorite ? 'rgba(194,96,96,0.12)' : 'rgba(255,251,240,0.03)',
              border: '1px solid ' + (lead.isFavorite ? 'rgba(194,96,96,0.22)' : 'var(--border)'),
              color: lead.isFavorite ? 'var(--red)' : 'var(--text-3)',
            }}
          >
            <Heart className={`w-3.5 h-3.5 ${lead.isFavorite ? 'fill-current' : ''}`} />
          </button>

          {lead.phone && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onContact}
              className="whatsapp-btn flex items-center gap-1.5 px-3 py-2 rounded-lg"
            >
              <Phone className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          )}

          <button className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{ background: 'rgba(255,251,240,0.03)', border: '1px solid var(--border)', color: 'var(--text-3)' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
