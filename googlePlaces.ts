// ─── Google Places client-side service ────────────────────────────────────────
// Usa a Maps JavaScript API com Places Library (sem CORS, projetada pro browser)

export type PlaceLead = {
  id: string;
  placeId: string;
  name: string;
  phone?: string;
  whatsapp?: string;
  address: string;
  city: string;
  category: string;
  rating: number;
  reviewCount: number;
  hasWebsite: boolean;
  website?: string;
  hasInstagram: boolean;
  instagram?: string;
  photos: number;
  score: 'hot' | 'medium' | 'cold';
  scoreLabel: string;
  opportunity: string;
  status: 'new';
  isFavorite: false;
  createdAt: string;
  lat?: number;
  lng?: number;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatWhatsApp(phone?: string): string {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('55') && digits.length >= 12) return digits;
  return `55${digits}`;
}

function extractCity(address: string, fallback: string): string {
  const parts = address.split(',');
  for (let i = parts.length - 1; i >= 0; i--) {
    const part = parts[i].trim().replace(/\s*-\s*[A-Z]{2}$/, '').trim();
    if (!part || part === 'Brasil' || /^\d/.test(part) || /^[A-Z]{2}$/.test(part)) continue;
    if (part.length > 2) return part;
  }
  return fallback;
}

function detectInstagram(website?: string): boolean {
  return !!website && website.toLowerCase().includes('instagram.com');
}

function mapTypes(types: string[]): string {
  const map: Record<string, string> = {
    restaurant: 'Restaurante', food: 'Alimentação', bar: 'Bar',
    cafe: 'Cafeteria', bakery: 'Panificadora', beauty_salon: 'Salão de Beleza',
    hair_care: 'Cabeleireiro', gym: 'Academia', health: 'Saúde',
    dentist: 'Odontologia', doctor: 'Consultório Médico', pharmacy: 'Farmácia',
    veterinary_care: 'Pet Shop / Veterinário', car_repair: 'Mecânica',
    store: 'Loja', clothing_store: 'Loja de Roupas', shoe_store: 'Sapataria',
    electronics_store: 'Eletrônicos', furniture_store: 'Móveis',
    real_estate_agency: 'Imobiliária', accounting: 'Contabilidade',
    lawyer: 'Advocacia', school: 'Escola', lodging: 'Hospedagem / Hotel',
    spa: 'Spa / Estética', laundry: 'Lavanderia', supermarket: 'Supermercado',
    car_dealer: 'Concessionária', travel_agency: 'Agência de Viagens',
  };
  for (const t of types) if (map[t]) return map[t];
  return 'Empresa Local';
}

function scoreLead(p: google.maps.places.PlaceResult): {
  score: 'hot' | 'medium' | 'cold';
  scoreLabel: string;
  opportunity: string;
  hasWebsite: boolean;
  hasInstagram: boolean;
} {
  const hasInstagram = detectInstagram(p.website);
  const hasWebsite = !!p.website && !hasInstagram;
  const photos = p.photos?.length ?? 0;
  const reviews = p.user_ratings_total ?? 0;
  const rating = p.rating ?? 0;

  if (!hasWebsite && !hasInstagram)
    return { score: 'hot', scoreLabel: 'Lead Quente', opportunity: 'Sem presença digital — alta conversão', hasWebsite, hasInstagram };
  if (!hasWebsite && reviews < 20)
    return { score: 'hot', scoreLabel: 'Lead Quente', opportunity: 'Sem site e poucas avaliações', hasWebsite, hasInstagram };
  if (!hasWebsite)
    return { score: 'hot', scoreLabel: 'Lead Quente', opportunity: 'Sem site — oportunidade de criação web', hasWebsite, hasInstagram };
  if (photos < 4)
    return { score: 'medium', scoreLabel: 'Lead Médio', opportunity: 'Poucos conteúdos visuais', hasWebsite, hasInstagram };
  if (rating < 4.0)
    return { score: 'medium', scoreLabel: 'Lead Médio', opportunity: 'Avaliação baixa — gestão de reputação', hasWebsite, hasInstagram };
  if (reviews < 30)
    return { score: 'medium', scoreLabel: 'Lead Médio', opportunity: 'Poucas avaliações — oportunidade de marketing', hasWebsite, hasInstagram };

  return { score: 'cold', scoreLabel: 'Lead Frio', opportunity: 'Presença digital ativa — monitorar', hasWebsite, hasInstagram };
}

// ─── Load SDK ─────────────────────────────────────────────────────────────────
let sdkLoaded = false;
let sdkLoading: Promise<void> | null = null;

function loadMapsSDK(apiKey: string): Promise<void> {
  if (sdkLoaded) return Promise.resolve();
  if (sdkLoading) return sdkLoading;

  sdkLoading = new Promise((resolve, reject) => {
    // Remove qualquer script anterior
    document.querySelectorAll('script[data-maps]').forEach(s => s.remove());

    const script = document.createElement('script');
    script.setAttribute('data-maps', '1');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&language=pt-BR&region=BR`;
    script.async = true;
    script.onload = () => { sdkLoaded = true; resolve(); };
    script.onerror = () => reject(new Error('Falha ao carregar Google Maps SDK. Verifique a chave da API.'));
    document.head.appendChild(script);
  });

  return sdkLoading;
}

// ─── Main Search ──────────────────────────────────────────────────────────────
export async function searchPlaces(
  niche: string,
  city: string,
  apiKey: string,
  onProgress?: (count: number) => void
): Promise<PlaceLead[]> {
  await loadMapsSDK(apiKey);

  return new Promise((resolve, reject) => {
    // PlacesService precisa de um elemento DOM como âncora
    const dummy = document.createElement('div');
    const service = new google.maps.places.PlacesService(dummy);

    const query = [niche, city ? `em ${city}` : ''].filter(Boolean).join(' ');

    const request: google.maps.places.TextSearchRequest = {
      query,
      region: 'BR',
      language: 'pt-BR' as any,
    };

    service.textSearch(request, (results, status, pagination) => {
      if (
        status !== google.maps.places.PlacesServiceStatus.OK &&
        status !== google.maps.places.PlacesServiceStatus.ZERO_RESULTS
      ) {
        reject(new Error(`Google Places: ${status}`));
        return;
      }

      const places = results ?? [];
      onProgress?.(places.length);

      // Busca detalhes de cada place em paralelo (lotes de 5)
      const fields = [
        'place_id', 'name', 'formatted_address', 'formatted_phone_number',
        'international_phone_number', 'website', 'rating',
        'user_ratings_total', 'photos', 'geometry', 'types',
      ];

      const detailPromises = places.slice(0, 20).map(
        (place) =>
          new Promise<PlaceLead | null>((res) => {
            if (!place.place_id) return res(null);
            service.getDetails({ placeId: place.place_id, fields }, (detail, dStatus) => {
              if (dStatus !== google.maps.places.PlacesServiceStatus.OK || !detail) return res(null);

              const { score, scoreLabel, opportunity, hasWebsite, hasInstagram } = scoreLead(detail);
              const phone = detail.international_phone_number ?? detail.formatted_phone_number;
              const whatsapp = formatWhatsApp(phone);

              res({
                id: detail.place_id!,
                placeId: detail.place_id!,
                name: detail.name ?? '',
                phone: detail.formatted_phone_number ?? undefined,
                whatsapp: whatsapp || undefined,
                address: detail.formatted_address ?? '',
                city: extractCity(detail.formatted_address ?? '', city),
                category: mapTypes(detail.types ?? []),
                rating: detail.rating ?? 0,
                reviewCount: detail.user_ratings_total ?? 0,
                hasWebsite,
                website: hasWebsite ? detail.website : undefined,
                hasInstagram,
                instagram: hasInstagram ? detail.website : undefined,
                photos: detail.photos?.length ?? 0,
                score,
                scoreLabel,
                opportunity,
                status: 'new',
                isFavorite: false,
                createdAt: new Date().toISOString().split('T')[0],
                lat: detail.geometry?.location?.lat(),
                lng: detail.geometry?.location?.lng(),
              });
            });
          })
      );

      Promise.all(detailPromises).then((leads) => {
        const valid = leads.filter(Boolean) as PlaceLead[];
        // Hot primeiro, depois medium, depois cold
        const order = { hot: 0, medium: 1, cold: 2 };
        valid.sort((a, b) => order[a.score] - order[b.score]);
        resolve(valid);
      });
    });
  });
}

// ─── API Key helpers ──────────────────────────────────────────────────────────
const KEY_STORAGE = 'leadmap_gmaps_key';
export const getStoredApiKey = () => localStorage.getItem(KEY_STORAGE) ?? '';
export const setStoredApiKey = (key: string) => localStorage.setItem(KEY_STORAGE, key);

// ─── API Key helpers v2 ───────────────────────────────────────────────────────
// Prioridade: env var injetada no build (VITE_GOOGLE_MAPS_API_KEY) > localStorage
const _ENV_KEY = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const _KEY_STORAGE = 'leadmap_gmaps_key_v2';
export const getApiKey = () => _ENV_KEY?.trim() || localStorage.getItem(_KEY_STORAGE) || '';
export const saveApiKey = (key: string) => localStorage.setItem(_KEY_STORAGE, key.trim());
