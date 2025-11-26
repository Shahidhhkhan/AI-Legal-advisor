
const searchCache: Map<string, any> = new Map();

export function getFromCache<T>(key: string): T | null {
  return searchCache.get(key) || null;
}

export function setInCache<T>(key: string, value: T): void {
  searchCache.set(key, value);
}
