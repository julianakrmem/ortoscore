import { beforeEach, describe, expect, it } from 'vitest';
import { loadFavorites, loadRecent, pushRecent, saveFavorites } from './preferences';

// localStorage mínimo em memória, para testar sem navegador.
class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  });
});

describe('favoritos', () => {
  it('salva e lê de volta', () => {
    saveFavorites(['kocher', 'ottawa-tornozelo']);
    expect(loadFavorites()).toEqual(['kocher', 'ottawa-tornozelo']);
  });

  it('devolve lista vazia quando não há nada salvo ou o conteúdo é inválido', () => {
    expect(loadFavorites()).toEqual([]);
    localStorage.setItem('ortoscore:favoritos', '{"quebrado":true}');
    expect(loadFavorites()).toEqual([]);
  });
});

describe('recentes', () => {
  it('guarda o mais recente primeiro, sem repetir', () => {
    pushRecent('mess');
    pushRecent('kocher');
    const next = pushRecent('mess');
    expect(next).toEqual(['mess', 'kocher']);
    expect(loadRecent()).toEqual(['mess', 'kocher']);
  });

  it('mantém no máximo 4 escores', () => {
    for (const id of ['a', 'b', 'c', 'd', 'e']) pushRecent(id);
    expect(loadRecent()).toEqual(['e', 'd', 'c', 'b']);
  });
});
