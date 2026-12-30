// Preserve the current brief and board in memory when storage is blocked.
const memory = new Map<string, string | null>()

export function readRaw(key: string) {
  if (memory.has(key)) return memory.get(key) ?? null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = readRaw(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown) {
  const raw = JSON.stringify(value)
  try {
    window.localStorage.setItem(key, raw)
    memory.delete(key)
  } catch {
    memory.set(key, raw)
  }
}

export function removeKey(key: string) {
  try {
    window.localStorage.removeItem(key)
    memory.delete(key)
  } catch {
    memory.set(key, null)
  }
}
