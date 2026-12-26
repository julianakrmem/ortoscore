/**
 * Preferências locais do aparelho: escores favoritos e últimos escores abertos.
 * Tudo fica no localStorage do navegador — nada sai do aparelho e nenhuma
 * resposta de paciente é guardada, só o identificador do escore.
 */

const FAVORITES_KEY = 'ortoscore:favoritos';
const RECENT_KEY = 'ortoscore:recentes';
const RECENT_LIMIT = 4;

function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeIds(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Armazenamento cheio ou bloqueado: a preferência só não fica salva.
  }
}

export function loadFavorites(): string[] {
  return readIds(FAVORITES_KEY);
}

export function saveFavorites(ids: string[]) {
  writeIds(FAVORITES_KEY, ids);
}

export function loadRecent(): string[] {
  return readIds(RECENT_KEY);
}

/** Marca o escore como o mais recente, sem repetir e mantendo só os últimos. */
export function pushRecent(id: string): string[] {
  const next = [id, ...loadRecent().filter((r) => r !== id)].slice(0, RECENT_LIMIT);
  writeIds(RECENT_KEY, next);
  return next;
}
