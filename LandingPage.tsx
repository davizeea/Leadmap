import { useState } from 'react';
import {
  MapPin, Zap, Target, MessageCircle, BarChart3, Star,
  Check, ArrowRight, ChevronRight, Globe,
  Users, TrendingUp, Shield, Sparkles, Phone, Building2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const features = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: 'Busca Inteligente',
    desc: 'Encontre empresas locais por nicho, cidade e raio com dados reais do Google Maps.',
    color: 'from-violet-500/20 to-purple-600/10',
    border: 'border-violet-500/20',
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Detecção de Oportunidades',
    desc: 'IA identifica automaticamente empresas sem site, Instagram abandonado e presença digital fraca.',
    color: 'from-rose-500/20 to-red-600/10',
    border: 'border-rose-500/20',
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    title: 'Templates com IA',
    desc: 'Mensagens personalizadas com variáveis dinâmicas para cada lead. Prospecte em segundos.',
    color: 'from-emerald-500/20 to-green-600/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Modo Caça Leads',
    desc: 'Prospecte leads em modo turbo. Abra, copie, envie e passe para o próximo automaticamente.',
    color: 'from-amber-500/20 to-yellow-600/10',
    border: 'border-amber-500/20',
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: 'Dashboard Completo',
    desc: 'Acompanhe mensagens, respostas, taxa de conversão e clientes fechados em tempo real.',
    color: 'from-blue-500/20 to-cyan-600/10',
    border: 'border-blue-500/20',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Exportação CSV/Excel',
    desc: 'Exporte seus leads com todos os dados para usar em qualquer outra ferramenta.',
    color: 'from-indigo-500/20 to-violet-600/10',
    border: 'border-indigo-500/20',
  },
];

const stats = [
  { value: '12.400+', label: 'Empresas encontradas', icon: <Building2 className="w-4 h-4" /> },
  { value: '89%', label: 'Leads sem site detectados', icon: <Globe className="w-4 h-4" /> },
  { value: '3.2x', label: 'Mais respostas vs. cold email', icon: <TrendingUp className="w-4 h-4" /> },
  { value: '4 dias', label: 'Para fechar 1º cliente', icon: <Zap className="w-4 h-4" /> },
];

const testimonials = [
  {
    name: 'Carlos Mendes',
    role: 'Freelancer – Designer Web',
    avatar: 'CM',
    content: 'Fechei 4 clientes na primeira semana! O modo caça leads é absurdamente eficiente. Nunca foi tão fácil prospectar.',
    rating: 5,
  },
  {
    name: 'Ana Paula',
    role: 'Agência Digital – SP',
    avatar: 'AP',
    content: 'O LeadMap encontrou 80+ empresas em Maringá sem site em menos de 30 segundos. Nossa equipe triplicou a prospecção.',
    rating: 5,
  },
  {
    name: 'Ricardo Santos',
    role: 'Dev Freelancer – PR',
    avatar: 'RS',
    content: 'Simplesmente o melhor investimento de R$9,99 que fiz. Já recuperei o valor 50x em contratos fechados.',
    rating: 5,
  },
];

const planFeatures = [
  'Buscas ilimitadas no Google Maps',
  'Dados completos dos leads',
  'Detecção automática de oportunidades',
  'Modo Caça Leads',
  'Templates com IA',
  'WhatsApp integrado',
  'Dashboard completo',
  'Exportação CSV/Excel',
  'Favoritos ilimitados',
  'Histórico de prospecção',
  'Metas e estatísticas',
  'Suporte prioritário',
];

export function LandingPage() {
  const { setCurrentPage } = useApp();
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080c14] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">LeadMap</span>
            <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full ml-1">Beta</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Funcionalidades</a>
            <a href="#how" className="text-sm text-slate-400 hover:text-white transition-colors">Como funciona</a>
            <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Preço</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage('login')}
              className="text-sm text-slate-400 hover:text-white transition-colors px-4 py-2"
            >
              Entrar
            </button>
            <button
              onClick={() => setCurrentPage('register')}
              className="btn-primary text-sm text-white font-medium px-5 py-2.5 rounded-xl flex items-center gap-2"
            >
              Testar Grátis
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 bg-grid overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-purple-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-8 text-sm text-violet-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>5 dias grátis – sem cartão de crédito</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            Encontre empresas que{' '}
            <span className="gradient-text">precisam de você</span>
            {' '}agora
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            O LeadMap detecta automaticamente empresas locais sem site, com Instagram abandonado
            e presença digital fraca — e te ajuda a fechar contratos pelo WhatsApp em minutos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage('register')}
              className="btn-primary text-white font-semibold px-8 py-4 rounded-xl text-base flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Zap className="w-5 h-5" />
              Começar grátis por 5 dias
            </button>
            <button
              onClick={() => setCurrentPage('login')}
              className="text-slate-400 hover:text-white transition-colors font-medium px-8 py-4 text-base flex items-center gap-2"
            >
              Já tenho conta
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 mt-4">Depois apenas R$9,99/mês · Cancele quando quiser</p>
        </div>

        {/* Mock dashboard preview */}
        <div className="max-w-5xl mx-auto mt-16 relative">
          <div className="glass rounded-2xl border border-violet-500/20 p-4 shadow-2xl purple-glow overflow-hidden">
            {/* Fake header */}
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-xs text-slate-500">LeadMap – Dashboard</span>
            </div>
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {[
                { label: 'Leads Encontrados', value: '847', color: 'text-violet-400' },
                { label: 'Leads Quentes', value: '234', color: 'text-red-400' },
                { label: 'Mensagens Hoje', value: '23', color: 'text-emerald-400' },
                { label: 'Clientes Fechados', value: '8', color: 'text-amber-400' },
              ].map((s, i) => (
                <div key={i} className="bg-white/3 rounded-xl p-3 border border-white/5">
                  <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            {/* Fake leads list */}
            <div className="space-y-2">
              {[
                { name: 'Barbearia do Zé', city: 'Maringá', score: 'hot', label: 'Lead Quente', tag: 'Sem site' },
                { name: 'Pizzaria Don Mario', city: 'Londrina', score: 'hot', label: 'Lead Quente', tag: 'Instagram abandonado' },
                { name: 'Academia FitLife', city: 'Maringá', score: 'medium', label: 'Lead Médio', tag: 'Poucas fotos' },
              ].map((l, i) => (
                <div key={i} className="flex items-center justify-between bg-white/2 rounded-lg px-4 py-3 border border-white/4">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${l.score === 'hot' ? 'bg-red-400' : 'bg-amber-400'}`} />
                    <div>
                      <p className="text-sm text-white font-medium">{l.name}</p>
                      <p className="text-xs text-slate-500">{l.city}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${l.score === 'hot' ? 'badge-hot' : 'badge-medium'}`}>{l.label}</span>
                    <span className="text-xs bg-white/5 text-slate-400 px-2 py-0.5 rounded-full border border-white/8">{l.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-violet-400 mb-2">{s.icon}</div>
              <p className="text-3xl font-black text-white mb-1">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 mb-6 text-sm text-violet-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tudo que você precisa para prospectar</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Funcionalidades <span className="gradient-text">poderosas</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Todas as ferramentas para encontrar, qualificar e fechar clientes em um só lugar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={`relative p-6 rounded-2xl bg-gradient-to-br ${f.color} border ${f.border} card-hover cursor-default transition-all duration-300 ${hoveredFeature === i ? 'scale-105' : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400 mb-4">
                  {f.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 border-y border-white/5 bg-gradient-to-b from-transparent to-violet-950/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Como <span className="gradient-text">funciona</span>
            </h2>
            <p className="text-slate-400 text-lg">3 passos para encontrar e fechar clientes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Busque empresas',
                desc: 'Digite o nicho e cidade. Ex: "academias em Maringá" e o LeadMap busca todas com dados do Google Maps.',
                icon: <MapPin className="w-6 h-6" />,
              },
              {
                step: '02',
                title: 'Filtre os melhores leads',
                desc: 'A IA detecta automaticamente quem não tem site, tem Instagram abandonado ou presença digital fraca.',
                icon: <Target className="w-6 h-6" />,
              },
              {
                step: '03',
                title: 'Prospecte no WhatsApp',
                desc: 'Use o template personalizado, abra o WhatsApp Web com a mensagem pronta e feche o contrato.',
                icon: <Phone className="w-6 h-6" />,
              },
            ].map((step, i) => (
              <div key={i} className="relative text-center">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-violet-500/30 to-transparent z-10" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600/20 to-purple-800/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="text-6xl font-black text-white/5 absolute -top-2 left-1/2 -translate-x-1/2">{step.step}</div>
                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we detect */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-full px-4 py-2 mb-6 text-sm text-rose-300">
                <Target className="w-3.5 h-3.5" />
                <span>Detecção automática de oportunidades</span>
              </div>
              <h2 className="text-4xl font-black text-white mb-6">
                Encontramos empresas que{' '}
                <span className="gradient-text">precisam de você</span>
              </h2>
              <div className="space-y-4">
                {[
                  { icon: <Globe className="w-4 h-4" />, text: 'Empresas sem site ou com site desatualizado', color: 'text-red-400', bg: 'bg-red-500/10' },
                  { icon: <MessageCircle className="w-4 h-4" />, text: 'Instagram abandonado há meses', color: 'text-pink-400', bg: 'bg-pink-500/10' },
                  { icon: <Star className="w-4 h-4" />, text: 'Poucas avaliações no Google', color: 'text-amber-400', bg: 'bg-amber-500/10' },
                  { icon: <Users className="w-4 h-4" />, text: 'Seguidores muito baixos para o nicho', color: 'text-blue-400', bg: 'bg-blue-500/10' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center ${item.color} flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <p className="text-slate-300 text-sm">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[
                { score: 'hot', label: '🔥 Lead Quente', text: 'Alta chance de conversão', desc: 'Barbearia do Zé · Sem site · Instagram parado', tags: ['Sem site', 'Sem Instagram'] },
                { score: 'medium', label: '⚡ Lead Médio', text: 'Possível oportunidade', desc: 'Academia FitLife · Instagram fraco · Poucas fotos', tags: ['Instagram fraco'] },
                { score: 'cold', label: '❄️ Lead Frio', text: 'Presença digital ativa', desc: 'Clínica Odonto Sorrir · Site + Instagram ativos', tags: ['Tem site', 'Instagram ativo'] },
              ].map((card, i) => (
                <div key={i} className={`p-4 rounded-xl border ${card.score === 'hot' ? 'badge-hot border-transparent' : card.score === 'medium' ? 'badge-medium border-transparent' : 'badge-cold border-transparent'} bg-white/3`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{card.label}</span>
                    <span className="text-xs opacity-70">{card.text}</span>
                  </div>
                  <p className="text-xs opacity-60 mb-2">{card.desc}</p>
                  <div className="flex gap-1.5">
                    {card.tags.map((t, j) => (
                      <span key={j} className="text-xs bg-white/10 px-2 py-0.5 rounded-full opacity-80">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              O que nossos <span className="gradient-text">usuários dizem</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 border border-white/5 card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-lg mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6 text-sm text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plano único – sem taxas ocultas</span>
          </div>
          <h2 className="text-4xl font-black text-white mb-4">
            Simples e <span className="gradient-text">acessível</span>
          </h2>

          <div className="mt-10 relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-violet-500/20 to-transparent rounded-3xl blur-xl" />
            <div className="relative glass rounded-3xl border border-violet-500/30 p-8 animate-glow-pulse">
              <div className="inline-flex items-center gap-2 bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full px-3 py-1 text-xs mb-6">
                ⭐ Mais popular
              </div>
              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-slate-500 text-lg">R$</span>
                <span className="text-6xl font-black text-white">9</span>
                <span className="text-4xl font-black text-white">,99</span>
                <span className="text-slate-400 text-lg mb-1">/mês</span>
              </div>
              <p className="text-slate-500 text-sm mb-8">5 dias grátis · Cancele quando quiser · PIX, Cartão</p>

              <div className="space-y-3 mb-8 text-left">
                {planFeatures.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-violet-400" />
                    </div>
                    <span className="text-slate-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage('register')}
                className="btn-primary w-full py-4 rounded-xl text-white font-bold text-base flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Começar 5 dias grátis
              </button>
              <p className="text-center text-xs text-slate-600 mt-3">Sem cartão de crédito necessário</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6 bg-gradient-to-b from-violet-950/20 to-transparent">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Pronto para <span className="gradient-text">encontrar seus próximos clientes?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Comece grátis agora e prospecte empresas locais em minutos.
          </p>
          <button
            onClick={() => setCurrentPage('register')}
            className="btn-primary text-white font-bold px-10 py-5 rounded-xl text-lg flex items-center gap-3 mx-auto"
          >
            <Zap className="w-6 h-6" />
            Criar conta grátis
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
              <MapPin className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-slate-400 text-sm font-medium">LeadMap</span>
          </div>
          <p className="text-slate-600 text-xs">© 2024 LeadMap. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Privacidade</a>
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Termos</a>
            <a href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
