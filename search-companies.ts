import type { Handler } from '@netlify/functions';

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
};

// CNAE por nicho
const NICHE_TO_CNAE: Record<string, string[]> = {
  'restaurante': ['5611201','5611202','5611203'],
  'lanchonete': ['5611204','5611205'],
  'pizzaria': ['5611201'],
  'hamburgueria': ['5611204'],
  'padaria': ['1091101','1091102'],
  'panificadora': ['1091101'],
  'bar': ['5611204','5620102'],
  'café': ['5612100'], 'cafeteria': ['5612100'],
  'adega': ['4723700'],
  'açougue': ['4722901'],
  'mercado': ['4711301','4711302'],
  'supermercado': ['4711301'],
  'salão': ['9602501','9602502'],
  'barbearia': ['9602501'],
  'cabeleireiro': ['9602501'],
  'estética': ['9602502'],
  'manicure': ['9602503'],
  'spa': ['9602504'],
  'academia': ['9313100'],
  'clínica': ['8630503','8630504'],
  'dentista': ['8630501','8630502'],
  'farmácia': ['4771701','4771702'],
  'veterinário': ['7500100'],
  'pet shop': ['4789004'],
  'mecânica': ['4520001','4520002'],
  'oficina': ['4520001'],
  'imobiliária': ['6821801','6821802'],
  'contabilidade': ['6920601','6920602'],
  'advocacia': ['6911701'],
  'escola': ['8511200','8512100'],
  'hotel': ['5510801'], 'pousada': ['5510802'],
  'lavanderia': ['9601701'],
  'ótica': ['4774100'],
  'gráfica': ['1813001'],
  'sorveteria': ['5611203'],
  'creche': ['8891000'],
  'psicólogo': ['8650003'],
  'fisioterapia': ['8650004'],
};

const CITY_IBGE: Record<string, string> = {
  'maringá': '4115200', 'sarandi': '4126272', 'londrina': '4113700',
  'curitiba': '4106902', 'cascavel': '4104808', 'ponta grossa': '4119905',
  'foz do iguaçu': '4108304', 'apucarana': '4101200', 'paranavaí': '4118402',
  'toledo': '4127106', 'colombo': '4105805', 'guarapuava': '4109401',
  'são josé dos pinhais': '4125506', 'cianorte': '4104659', 'cambé': '4103900',
  'são paulo': '3550308', 'campinas': '3509502', 'guarulhos': '3518800',
  'são bernardo do campo': '3548708', 'santo andré': '3547809',
  'osasco': '3534401', 'sorocaba': '3552205', 'ribeirão preto': '3543402',
  'santos': '3548500', 'jundiaí': '3525904', 'piracicaba': '3538709',
  'bauru': '3506003', 'são josé dos campos': '3549904',
  'rio de janeiro': '3304557', 'niterói': '3303302', 'nova iguaçu': '3303500',
  'duque de caxias': '3301702', 'são gonçalo': '3304904', 'petrópolis': '3303906',
  'belo horizonte': '3106200', 'uberlândia': '3170206', 'contagem': '3118601',
  'juiz de fora': '3136702', 'montes claros': '3143302',
  'porto alegre': '4314902', 'caxias do sul': '4305108', 'pelotas': '4314407',
  'canoas': '4304606', 'santa maria': '4316907', 'novo hamburgo': '4313409',
  'florianópolis': '4205407', 'joinville': '4209102', 'blumenau': '4202404',
  'chapecó': '4204202', 'criciúma': '4204608',
  'salvador': '2927408', 'feira de santana': '2910800',
  'fortaleza': '2304400', 'recife': '2611606', 'manaus': '1302603',
  'belém': '1501402', 'goiânia': '5208707', 'brasília': '5300108',
  'maceió': '2704302', 'natal': '2408102', 'campo grande': '5002704',
  'cuiabá': '5103403', 'aracaju': '2800308', 'joão pessoa': '2507507',
  'são luís': '2111300', 'teresina': '2211001', 'palmas': '1721000',
  'porto velho': '1100205', 'macapá': '1600303', 'boa vista': '1400100',
  'araucária': '4101804', 'pinhais': '4119152', 'campo mourão': '4104303',
  'umuarama': '4128104', 'arapongas': '4101408', 'ibiporã': '4109500',
  'rolândia': '4122404', 'bandeirantes': '4102406',
};

function normalize(s: string) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function getCNAEs(niche: string): string[] {
  const n = normalize(niche);
  if (NICHE_TO_CNAE[n]) return NICHE_TO_CNAE[n];
  for (const [k, v] of Object.entries(NICHE_TO_CNAE)) {
    if (n.includes(k) || k.includes(n)) return v;
  }
  return [];
}

function getIBGE(city: string): string | null {
  const c = normalize(city);
  for (const [k, v] of Object.entries(CITY_IBGE)) {
    if (normalize(k) === c) return v;
  }
  return null;
}

function formatPhone(phones: any[]): string {
  if (!phones?.length) return '';
  const p = phones[0];
  return `(${p.area}) ${p.number}`;
}

function formatWhatsApp(phones: any[]): string {
  if (!phones?.length) return '';
  const p = phones[0];
  return `55${p.area}${String(p.number).replace(/\D/g, '')}`;
}

function toLead(c: any, city: string, category: string) {
  const hasWebsite = !!c.website;
  const hasPhone = !!c.phones?.length;
  const score = !hasWebsite ? 'hot' : !hasPhone ? 'medium' : 'cold';
  const scoreLabel = score === 'hot' ? 'Lead Quente' : score === 'medium' ? 'Lead Médio' : 'Lead Frio';
  const opportunity = !hasWebsite
    ? 'Empresa sem site — oportunidade de criação web'
    : 'Tem site mas pode precisar de marketing digital';

  const addr = [c.address?.street, c.address?.number, c.address?.district, c.address?.city || city]
    .filter(Boolean).join(', ');

  return {
    id: c.taxId,
    placeId: c.taxId,
    name: c.alias || c.company?.name || 'Empresa',
    phone: formatPhone(c.phones) || undefined,
    whatsapp: formatWhatsApp(c.phones) || undefined,
    address: addr,
    city: c.address?.city || city,
    category,
    rating: 0, reviewCount: 0,
    hasWebsite,
    website: c.website || undefined,
    hasInstagram: c.website?.includes('instagram') || false,
    photos: 0, score, scoreLabel, opportunity,
    status: 'new', isFavorite: false,
    createdAt: new Date().toISOString().split('T')[0],
  };
}

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };

  const { niche = '', city = '' } = event.queryStringParameters ?? {};
  if (!niche || !city) return { statusCode: 400, headers, body: JSON.stringify({ error: 'niche e city obrigatórios' }) };

  const cnaes = getCNAEs(niche);
  const ibge = getIBGE(city);
  const category = niche.charAt(0).toUpperCase() + niche.slice(1);

  if (!ibge) return { statusCode: 400, headers, body: JSON.stringify({ error: `Cidade "${city}" não encontrada. Tente outra cidade.` }) };

  const leads: any[] = [];
  const seen = new Set<string>();

  const cnaesToTry = cnaes.length ? cnaes.slice(0, 2) : ['5611201'];

  for (const cnae of cnaesToTry) {
    if (leads.length >= 20) break;
    try {
      const url = `https://open.cnpja.com/office?status=ACTIVE&limit=20&city_ibge=${ibge}&main_cnae=${cnae}`;
      const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
      if (!res.ok) continue;
      const data = await res.json();
      const companies: any[] = Array.isArray(data) ? data : (data.data ?? data.offices ?? []);
      for (const c of companies) {
        if (!c.taxId || seen.has(c.taxId)) continue;
        seen.add(c.taxId);
        leads.push(toLead(c, city, category));
      }
    } catch { continue; }
  }

  const order: Record<string, number> = { hot: 0, medium: 1, cold: 2 };
  leads.sort((a, b) => order[a.score] - order[b.score]);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ leads, total: leads.length }),
  };
};
