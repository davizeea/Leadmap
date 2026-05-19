import type { Handler, HandlerEvent, HandlerResponse } from '@netlify/functions';

const GOOGLE_KEY = process.env.GOOGLE_MAPS_API_KEY;
const PLACES_BASE = 'https://maps.googleapis.com/maps/api/place';
const MAX_RESULTS = 20;

// ─── Types ──────────────────────────────────────────────────
interface PlaceResult {
  place_id: string;
  name: string;
  formatted_address: string;
  rating?: number;
  user_ratings_total?: number;
  photos?: { photo_reference: string }[];
  geometry: { location: { lat: number; lng: number } };
  types: string[];
}

interface PlaceDetails {
  place_id: string;
  name: string;
  formatted_address: string;
  formatted_phone_number?: string;
  international_phone_number?: string;
  website?: string;
  rating?: number;
  user_ratings_total?: number;
  photos?: { photo_reference: string }[];
  geometry: { location: { lat: number; lng: number } };
  types: string[];
}

// ─── Helpers ─────────────────────────────────────────────────
function formatWhatsApp(phone?: string): string {
  if (!phone) return '';
  // Remove tudo exceto dígitos
  const digits = phone.replace(/\D/g, '');
  // Se já começa com 55 (Brasil), retorna; senão adiciona
  if (digits.startsWith('55') && digits.length >= 12) return digits;
  return `55${digits}`;
}

function extractCity(address: string): string {
  // "Rua X, 123 - Bairro, Cidade - Estado, CEP, Brasil"
  const parts = address.split(',');
  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i].trim();
    // Pula "Brasil", CEP e Estado (siglas de 2 letras)
    if (part === 'Brasil') continue;
    if (/^\d{5}-?\d{3}$/.test(part)) continue;
    if (/^[A-Z]{2}$/.test(part)) continue;
    if (/\d/.test(part)) continue;
    // Verifica se contém " - " (ex: "Bairro - SP")
    if (part.includes(' - ')) {
      const sub = part.split(' - ')[0].trim();
      if (sub.length > 2) return sub;
      continue;
    }
    if (part.length > 2) return part;
  }
  return '';
}

function detectInstagram(website?: string): boolean {
  if (!website) return false;
  // Alguns negócios colocam instagram como "site"
  return website.toLowerCase().includes('instagram.com') ||
    website.toLowerCase().includes('instagram');
}

function scorePlace(details: PlaceDetails) {
  const hasWebsite = !!details.website && !detectInstagram(details.website);
  const hasInstagram = detectInstagram(details.website);
  const rating = details.rating ?? 0;
  const reviewCount = details.user_ratings_total ?? 0;
  const photoCount = details.photos?.length ?? 0;

  let score: 'hot' | 'medium' | 'cold';
  let scoreLabel: string;
  let opportunity: string;

  if (!hasWebsite && !hasInstagram) {
    score = 'hot';
    scoreLabel = 'Lead Quente';
    opportunity = 'Nenhuma presença digital detectada — alta conversão';
  } else if (!hasWebsite && reviewCount < 20) {
    score = 'hot';
    scoreLabel = 'Lead Quente';
    opportunity = 'Sem site e poucas avaliações — ótima oportunidade';
  } else if (!hasWebsite) {
    score = 'hot';
    scoreLabel = 'Lead Quente';
    opportunity = 'Empresa sem site — oportunidade de criação web';
  } else if (photoCount < 4) {
    score = 'medium';
    scoreLabel = 'Lead Médio';
    opportunity = 'Site presente mas poucos conteúdos visuais';
  } else if (rating < 4.0) {
    score = 'medium';
    scoreLabel = 'Lead Médio';
    opportunity = 'Avaliação baixa — gestão de reputação digital';
  } else if (reviewCount < 30) {
    score = 'medium';
    scoreLabel = 'Lead Médio';
    opportunity = 'Poucas avaliações — oportunidade de marketing';
  } else {
    score = 'cold';
    scoreLabel = 'Lead Frio';
    opportunity = 'Presença digital ativa — monitorar';
  }

  return { score, scoreLabel, opportunity, hasWebsite, hasInstagram, photoCount };
}

function mapTypeToCategory(types: string[]): string {
  const mapping: Record<string, string> = {
    restaurant: 'Restaurante',
    food: 'Alimentação',
    bar: 'Bar',
    cafe: 'Cafeteria',
    bakery: 'Panificadora',
    beauty_salon: 'Salão de Beleza',
    hair_care: 'Cabeleireiro',
    gym: 'Academia',
    health: 'Saúde',
    dentist: 'Odontologia',
    doctor: 'Consultório Médico',
    hospital: 'Hospital',
    pharmacy: 'Farmácia',
    veterinary_care: 'Pet Shop / Veterinário',
    car_repair: 'Mecânica',
    car_dealer: 'Concessionária',
    store: 'Loja',
    clothing_store: 'Loja de Roupas',
    shoe_store: 'Sapataria',
    electronics_store: 'Eletrônicos',
    furniture_store: 'Móveis',
    hardware_store: 'Ferragem',
    real_estate_agency: 'Imobiliária',
    travel_agency: 'Agência de Viagens',
    accounting: 'Contabilidade',
    lawyer: 'Advocacia',
    school: 'Escola',
    lodging: 'Hospedagem / Hotel',
    beauty_salon_nails: 'Studio de Unhas',
    spa: 'Spa / Estética',
    laundry: 'Lavanderia',
    supermarket: 'Supermercado',
    convenience_store: 'Mercadinho',
  };

  for (const type of types) {
    if (mapping[type]) return mapping[type];
  }
  return 'Empresa Local';
}

// ─── Text Search ─────────────────────────────────────────────
async function textSearch(
  query: string,
  pagetoken?: string
): Promise<{ results: PlaceResult[]; next_page_token?: string }> {
  const params = new URLSearchParams({
    query,
    language: 'pt-BR',
    region: 'BR',
    key: GOOGLE_KEY!,
  });
  if (pagetoken) params.set('pagetoken', pagetoken);

  const res = await fetch(`${PLACES_BASE}/textsearch/json?${params}`);
  const data = await res.json();

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places Text Search error: ${data.status} — ${data.error_message ?? ''}`);
  }

  return {
    results: data.results ?? [],
    next_page_token: data.next_page_token,
  };
}

// ─── Place Details ────────────────────────────────────────────
async function getDetails(placeId: string): Promise<PlaceDetails> {
  const fields = [
    'place_id', 'name', 'formatted_address', 'formatted_phone_number',
    'international_phone_number', 'website', 'rating',
    'user_ratings_total', 'photos', 'geometry', 'types',
  ].join(',');

  const params = new URLSearchParams({
    place_id: placeId,
    fields,
    language: 'pt-BR',
    key: GOOGLE_KEY!,
  });

  const res = await fetch(`${PLACES_BASE}/details/json?${params}`);
  const data = await res.json();

  if (data.status !== 'OK') {
    throw new Error(`Place Details error: ${data.status}`);
  }

  return data.result as PlaceDetails;
}

// ─── Main handler ─────────────────────────────────────────────
const handler: Handler = async (event: HandlerEvent): Promise<HandlerResponse> => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  // Preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (!GOOGLE_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'GOOGLE_MAPS_API_KEY não configurada no ambiente.' }),
    };
  }

  const { niche = '', city = '', radius = '10' } = event.queryStringParameters ?? {};

  if (!niche && !city) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Forneça niche e/ou city.' }),
    };
  }

  try {
    // Monta a query em português para resultados brasileiros
    const query = [niche, city && `em ${city}`].filter(Boolean).join(' ');
    const radiusKm = Math.min(Number(radius) || 10, 50);

    // Busca inicial
    const { results: firstPage, next_page_token } = await textSearch(query);

    // Se poucos resultados, tenta segunda página
    let allPlaces = firstPage;
    if (firstPage.length < 10 && next_page_token) {
      // Google exige 2s de delay antes do next_page_token
      await new Promise(r => setTimeout(r, 2000));
      const { results: secondPage } = await textSearch(query, next_page_token);
      allPlaces = [...firstPage, ...secondPage];
    }

    // Limita e busca detalhes em paralelo (lotes de 5 para não sobrecarregar)
    const limited = allPlaces.slice(0, MAX_RESULTS);
    const leads: any[] = [];

    // Lotes de 5 em paralelo
    for (let i = 0; i < limited.length; i += 5) {
      const batch = limited.slice(i, i + 5);
      const detailsArr = await Promise.allSettled(
        batch.map(p => getDetails(p.place_id))
      );

      for (const result of detailsArr) {
        if (result.status !== 'fulfilled') continue;
        const d = result.value;
        const { score, scoreLabel, opportunity, hasWebsite, hasInstagram, photoCount } = scorePlace(d);

        const whatsapp = formatWhatsApp(d.international_phone_number ?? d.formatted_phone_number);
        const city_extracted = extractCity(d.formatted_address);

        leads.push({
          id: d.place_id,
          placeId: d.place_id,
          name: d.name,
          phone: d.formatted_phone_number ?? undefined,
          whatsapp: whatsapp || undefined,
          address: d.formatted_address,
          city: city_extracted || city,
          category: mapTypeToCategory(d.types ?? []),
          rating: d.rating ?? 0,
          reviewCount: d.user_ratings_total ?? 0,
          hasWebsite,
          website: hasWebsite ? d.website : undefined,
          hasInstagram,
          instagram: hasInstagram ? d.website : undefined,
          photos: photoCount,
          score,
          scoreLabel,
          opportunity,
          status: 'new',
          isFavorite: false,
          createdAt: new Date().toISOString().split('T')[0],
          lat: d.geometry?.location.lat,
          lng: d.geometry?.location.lng,
        });
      }
    }

    // Ordena: hot primeiro, depois medium, depois cold
    const order = { hot: 0, medium: 1, cold: 2 };
    leads.sort((a, b) => order[a.score as keyof typeof order] - order[b.score as keyof typeof order]);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ leads, total: leads.length, query }),
    };
  } catch (err: any) {
    console.error('[places-search]', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message ?? 'Erro interno' }),
    };
  }
};

export { handler };
