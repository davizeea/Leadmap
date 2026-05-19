import { Crown, Check, Shield, Star, CreditCard, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

const features = [
  'Buscas ilimitadas no Google Maps',
  'Dados completos de todos os leads',
  'Detecção automática com IA',
  'Modo Caça Leads ilimitado',
  'Templates com IA personalizada',
  'WhatsApp integrado',
  'Dashboard completo',
  'Exportação CSV/Excel',
  'Favoritos ilimitados',
  'Histórico completo',
  'Metas e estatísticas avançadas',
  'Suporte prioritário 24/7',
];

export function UpgradePage() {
  const { setCurrentPage, toast, user } = useApp();

  const handlePay = (method: string) => {
    toast(`Redirecionando para pagamento via ${method}...`, 'info');
    setTimeout(() => {
      toast('Esta é uma demo. Integração com Stripe/MercadoPago disponível na versão de produção.', 'info');
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => setCurrentPage('dashboard')}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar ao Dashboard
      </button>

      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-4 text-sm text-amber-300">
          <Crown className="w-4 h-4" />
          <span>Plano Premium</span>
        </div>
        <h1 className="text-3xl font-black text-white">
          Desbloqueie tudo por{' '}
          <span className="gradient-text">R$9,99/mês</span>
        </h1>
        <p className="text-slate-400 mt-2">
          {user?.plan === 'free' && user.trialDaysLeft > 0
            ? `Você tem ${user.trialDaysLeft} dias de trial restantes.`
            : 'Continue encontrando e fechando clientes.'}
          {' '}Assine e cancele quando quiser.
        </p>
      </div>

      {/* Main card */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/20 to-transparent rounded-3xl blur-xl" />
        <div className="relative glass rounded-3xl border border-violet-500/30 p-8 animate-glow-pulse">
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-slate-500 text-lg">R$</span>
            <span className="text-6xl font-black text-white">9</span>
            <span className="text-4xl font-black text-white">,99</span>
            <span className="text-slate-400 text-lg mb-1">/mês</span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-8">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                  <Check className="w-2.5 h-2.5 text-violet-400" />
                </div>
                <span className="text-slate-300 text-xs">{f}</span>
              </div>
            ))}
          </div>

          {/* Payment methods */}
          <div className="space-y-3">
            <p className="text-slate-500 text-xs text-center mb-3">Escolha a forma de pagamento</p>

            <button
              onClick={() => handlePay('Cartão de Crédito')}
              className="w-full btn-primary py-3.5 rounded-xl text-white font-bold flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Pagar com Cartão – R$9,99/mês
            </button>

            <button
              onClick={() => handlePay('PIX')}
              className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 py-3.5 rounded-xl text-emerald-300 font-bold flex items-center justify-center gap-2 transition-all"
            >
              <span className="text-lg">⚡</span>
              Pagar com PIX
            </button>

            <button
              onClick={() => handlePay('Mercado Pago')}
              className="w-full bg-blue-600/15 hover:bg-blue-600/20 border border-blue-500/25 py-3.5 rounded-xl text-blue-300 font-bold flex items-center justify-center gap-2 transition-all"
            >
              <span className="text-sm">🏦</span>
              Pagar com Mercado Pago
            </button>
          </div>

          <p className="text-center text-xs text-slate-600 mt-4 flex items-center justify-center gap-1.5">
            <Shield className="w-3 h-3" />
            Pagamento 100% seguro · Cancele quando quiser
          </p>
        </div>
      </div>

      {/* Testimonial */}
      <div className="glass-card border border-white/5 rounded-2xl p-5">
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="text-slate-300 text-sm italic">"Fechei 4 clientes na primeira semana! O retorno do investimento é absurdo pelo preço."</p>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-xs font-bold">CM</div>
          <span className="text-slate-500 text-xs">Carlos Mendes – Freelancer Web</span>
        </div>
      </div>

      {/* FAQ */}
      <div className="glass-card border border-white/5 rounded-2xl p-5 space-y-4">
        <h3 className="text-white font-medium">Perguntas frequentes</h3>
        {[
          { q: 'Posso cancelar quando quiser?', a: 'Sim! Sem multa ou fidelidade. Cancele a qualquer momento pelo painel.' },
          { q: 'Meu trial expira automaticamente?', a: 'Após 5 dias, as funções premium são bloqueadas até a assinatura.' },
          { q: 'Os dados do Google Maps são reais?', a: 'Sim, usamos a API oficial do Google Places para dados precisos e atualizados.' },
        ].map((faq, i) => (
          <div key={i}>
            <p className="text-slate-200 text-sm font-medium">{faq.q}</p>
            <p className="text-slate-500 text-xs mt-1">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
