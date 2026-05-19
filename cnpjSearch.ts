// ─── Busca de empresas via APIs públicas brasileiras ─────────────────────────
// Usa CNPJA (open.cnpja.com) — gratuito, sem chave, sem cartão
// Fallback: BrasilAPI

import type { Lead } from '../types';

// Mapa nicho → CNAE (Classificação Nacional de Atividades Econômicas)
const NICHE_TO_CNAE: Record<string, string[]> = {
  // Alimentação
  'restaurante': ['5611201','5611202','5611203'],
  'lanchonete': ['5611204','5611205'],
  'pizzaria': ['5611201'],
  'hamburgueria': ['5611204'],
  'padaria': ['1091101','1091102'],
  'panificadora': ['1091101'],
  'sorveteria': ['5611203'],
  'bar': ['5611204','5620102'],
  'café': ['5612100'],
  'cafeteria': ['5612100'],
  'adega': ['4723700'],
  'açougue': ['4722901','4722902'],
  'mercearia': ['4712100'],
  'mercado': ['4711301','4711302'],
  'supermercado': ['4711301'],
  // Beleza
  'salão': ['9602501','9602502'],
  'barbearia': ['9602501'],
  'cabeleireiro': ['9602501'],
  'estética': ['9602502'],
  'manicure': ['9602503'],
  'spa': ['9602504'],
  'depilação': ['9602505'],
  // Saúde
  'academia': ['9313100'],
  'clínica': ['8630503','8630504'],
  'dentista': ['8630501','8630502'],
  'psicólogo': ['8650003'],
  'fisioterapia': ['8650004'],
  'farmácia': ['4771701','4771702'],
  'veterinário': ['7500100'],
  'pet shop': ['4789004'],
  // Serviços
  'mecânica': ['4520001','4520002'],
  'oficina': ['4520001'],
  'elétrica': ['4321500'],
  'hidráulica': ['4322301'],
  'marcenaria': ['1622601','1622602'],
  'serralheria': ['2542000'],
  'imobiliária': ['6821801','6821802'],
  'contabilidade': ['6920601','6920602'],
  'advocacia': ['6911701'],
  'escola': ['8511200','8512100'],
  'creche': ['8891000'],
  'hotel': ['5510801'],
  'pousada': ['5510802'],
  'lavanderia': ['9601701'],
  'gráfica': ['1813001'],
  // Varejo
  'farmácia': ['4771701'],
  'ótica': ['4774100'],
  'joalheria': ['4783101'],
  'livraria': ['4761001'],
  'papelaria': ['4761002'],
  'informática': ['4751201'],
  'celular': ['4752100'],
  'roupas': ['4781400'],
  'calçados': ['4782201'],
  'móveis': ['4754701'],
  'eletrodomésticos': ['4753900'],
};

function getNicheCode(niche: string): string[] {
  const lower = niche.toLowerCase().trim();
  // Busca exata
  if (NICHE_TO_CNAE[lower]) return NICHE_TO_CNAE[lower];
  // Busca parcial
  for (const [key, codes] of Object.entries(NICHE_TO_CNAE)) {
    if (lower.includes(key) || key.includes(lower)) return codes;
  }
  return [];
}

// Código IBGE por cidade (principais cidades brasileiras)
const CITY_TO_IBGE: Record<string, string> = {
  // Paraná
  'maringá': '4115200', 'sarandi': '4126272', 'londrina': '4113700',
  'curitiba': '4106902', 'cascavel': '4104808', 'ponta grossa': '4119905',
  'foz do iguaçu': '4108304', 'apucarana': '4101200', 'campo mourão': '4104303',
  'umuarama': '4128104', 'paranavaí': '4118402', 'toledo': '4127106',
  'araucária': '4101804', 'pinhais': '4119152', 'colombo': '4105805',
  'guarapuava': '4109401', 'paranaguá': '4118204', 'são josé dos pinhais': '4125506',
  'cianorte': '4104659', 'rolândia': '4122404', 'arapongas': '4101408',
  'cambé': '4103900', 'ibiporã': '4109500', 'bandeirantes': '4102406',
  // São Paulo
  'são paulo': '3550308', 'campinas': '3509502', 'guarulhos': '3518800',
  'são bernardo do campo': '3548708', 'santo andré': '3547809',
  'osasco': '3534401', 'sorocaba': '3552205', 'ribeirão preto': '3543402',
  'santos': '3548500', 'mogi das cruzes': '3530607', 'jundiaí': '3525904',
  'piracicaba': '3538709', 'bauru': '3506003', 'são josé dos campos': '3549904',
  // Rio de Janeiro
  'rio de janeiro': '3304557', 'niterói': '3303302', 'nova iguaçu': '3303500',
  'duque de caxias': '3301702', 'são gonçalo': '3304904', 'petrópolis': '3303906',
  // Minas Gerais
  'belo horizonte': '3106200', 'uberlândia': '3170206', 'contagem': '3118601',
  'juiz de fora': '3136702', 'betim': '3106705', 'montes claros': '3143302',
  // Rio Grande do Sul
  'porto alegre': '4314902', 'caxias do sul': '4305108', 'pelotas': '4314407',
  'canoas': '4304606', 'santa maria': '4316907', 'novo hamburgo': '4313409',
  // Santa Catarina
  'florianópolis': '4205407', 'joinville': '4209102', 'blumenau': '4202404',
  'são josé': '4216602', 'criciúma': '4204608', 'chapecó': '4204202',
  // Bahia
  'salvador': '2927408', 'feira de santana': '2910800', 'vitória da conquista': '2933307',
  // Outros estados
  'fortaleza': '2304400', 'recife': '2611606', 'manaus': '1302603',
  'belém': '1501402', 'goiânia': '5208707', 'brasília': '5300108',
  'maceió': '2704302', 'natal': '2408102', 'teresina': '2211001',
  'campo grande': '5002704', 'cuiabá': '5103403', 'porto velho': '1100205',
  'macapá': '1600303', 'boa vista': '1400100', 'palmas': '1721000',
  'aracaju': '2800308', 'joão pessoa': '2507507', 'são luís': '2111300',
};

function getCityCode(city: string): string | null {
  const lower = city.toLowerCase().trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  for (const [key, code] of Object.entries(CITY_TO_IBGE)) {
    const normalizedKey = key.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (normalizedKey === lower || normalizedKey.includes(lower) || lower.includes(normalizedKey)) {
      return code;
    }
  }
  return null;
}

function scoreCompany(company: any): {
  score: 'hot' | 'medium' | 'cold';
  scoreLabel: string;
  opportunity: string;
} {
  const hasWebsite = !!company.website;
  const hasPhone = !!(company.phones?.[0]?.number || company.ddd);
  const emails = company.emails?.length ?? 0;

  if (!hasWebsite) {
    return {
      score: 'hot',
      scoreLabel: 'Lead Quente',
      opportunity: 'Empresa sem site — oportunidade de criação web',
    };
  }
  if (emails === 0) {
    return {
      score: 'medium',
      scoreLabel: 'Lead Médio',
      opportunity: 'Tem site mas sem presença de marketing digital',
    };
  }
  return {
    score: 'cold',
    scoreLabel: 'Lead Frio',
    opportunity: 'Presença digital estabelecida',
  };
}

function formatPhone(company: any): string {
  const phone = company.phones?.[0];
  if (!phone) return '';
  const ddd = phone.area || '';
  const number = phone.number || '';
  return `(${ddd}) ${number}`;
}

function formatWhatsApp(company: any): string {
  const phone = company.phones?.[0];
  if (!phone) return '';
  const area = String(phone.area || '');
  const number = String(phone.number || '').replace(/\D/g, '');
  return `55${area}${number}`;
}

function mapCompanyToLead(company: any, city: string, category: string): Lead {
  const { score, scoreLabel, opportunity } = scoreCompany(company);
  const address = [
    company.address?.street,
    company.address?.number,
    company.address?.district,
    company.address?.city || city,
  ].filter(Boolean).join(', ');

  return {
    id: company.taxId || company.cnpj || Math.random().toString(36).slice(2),
    placeId: company.taxId || company.cnpj,
    name: company.alias || company.company?.name || company.razaoSocial || 'Empresa',
    phone: formatPhone(company) || undefined,
    whatsapp: formatWhatsApp(company) || undefined,
    address,
    city: company.address?.city || city,
    category,
    rating: 0,
    reviewCount: 0,
    hasWebsite: !!company.website,
    website: company.website || undefined,
    hasInstagram: company.website?.includes('instagram') || false,
    instagram: undefined,
    photos: 0,
    score,
    scoreLabel,
    opportunity,
    status: 'new',
    isFavorite: false,
    createdAt: new Date().toISOString().split('T')[0],
    lastInstagramPost: undefined,
  } as Lead;
}

// ─── Main search function ─────────────────────────────────────────────────────
export async function searchBrazilianCompanies(
  niche: string,
  city: string,
): Promise<Lead[]> {
  const cnaes = getNicheCode(niche);
  const ibgeCode = getCityCode(city);

  if (!ibgeCode && !cnaes.length) {
    throw new Error('Cidade não encontrada. Tente uma cidade maior próxima.');
  }

  const categoryLabel = niche.charAt(0).toUpperCase() + niche.slice(1).toLowerCase();
  const results: Lead[] = [];
  const seen = new Set<string>();

  // Tenta com cada CNAE
  const cnaesToTry = cnaes.length > 0 ? cnaes.slice(0, 3) : ['9999999'];

  for (const cnae of cnaesToTry) {
    if (results.length >= 20) break;

    try {
      // CNPJA open API - gratuita e sem chave
      let url = `https://open.cnpja.com/office?`;
      const params: string[] = ['status=ACTIVE', 'limit=20'];
      
      if (ibgeCode) params.push(`city_ibge=${ibgeCode}`);
      if (cnae !== '9999999') params.push(`main_cnae=${cnae}`);
      
      url += params.join('&');

      const res = await fetch(url, {
        headers: { 'Accept': 'application/json' },
      });

      if (!res.ok) continue;

      const data = await res.json();
      const companies = data.data ?? data.offices ?? data ?? [];

      if (!Array.isArray(companies)) continue;

      for (const company of companies) {
        const id = company.taxId || company.cnpj;
        if (!id || seen.has(id)) continue;
        seen.add(id);
        results.push(mapCompanyToLead(company, city, categoryLabel));
      }
    } catch {
      continue;
    }
  }

  // Fallback: BrasilAPI por CNPJ se não encontrou nada
  if (results.length === 0) {
    throw new Error(
      `Nenhuma empresa encontrada para "${niche}" em "${city}". Tente outro nicho ou cidade.`
    );
  }

  // Ordena hot primeiro
  const order = { hot: 0, medium: 1, cold: 2 };
  results.sort((a, b) => order[a.score] - order[b.score]);

  return results;
}
