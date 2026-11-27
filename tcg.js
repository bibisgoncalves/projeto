// Cliente da Pokémon TCG API (https://docs.pokemontcg.io) — cartas por número da Pokédex nacional.
// Funciona sem chave (1.000 req/dia, 30/min). Com chave gratuita (dev.pokemontcg.io): 20.000 req/dia.
// Para usar a chave, crie um arquivo .env.local com EXPO_PUBLIC_POKEMONTCG_API_KEY=sua_chave
const API = 'https://api.pokemontcg.io/v2';
const KEY = process.env.EXPO_PUBLIC_POKEMONTCG_API_KEY;

const cache = {};

export async function fetchCards(dex) {
  if (cache[dex]) return cache[dex];

  const params = new URLSearchParams({
    q: `nationalPokedexNumbers:${dex}`,
    orderBy: '-set.releaseDate',
    pageSize: '30',
    select: 'id,name,number,rarity,images,set',
  });

  // a API é gratuita e às vezes lenta: limita a espera
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(`${API}/cards?${params.toString()}`, {
      headers: KEY ? { 'X-Api-Key': KEY } : {},
      signal: ctrl.signal,
    });
    if (res.status === 429) throw new Error('rate');
    if (!res.ok) throw new Error(`TCG ${res.status}`);
    const json = await res.json();
    cache[dex] = { cards: json.data || [], total: json.totalCount ?? (json.data || []).length };
    return cache[dex];
  } finally {
    clearTimeout(timer);
  }
}
