import { useCallback, useSyncExternalStore } from 'react'

import type { BookingInput } from '../shared/validation'
import { readJson, readRaw, removeKey, writeJson } from './storage'

export const KEYS = {
  saved: 'blueprint.saved.v1',
  draft: 'blueprint.booking-draft.v1',
  booking: 'blueprint.booking.v1',
} as const

const EVENT = 'blueprint-store'
const cache = new Map<string, { raw: string | null; value: unknown }>()

function read<T>(key: string, fallback: T): T {
  const raw = readRaw(key)
  const hit = cache.get(key)
  if (hit && hit.raw === raw) return hit.value as T
  const value = raw ? readJson<T>(key, fallback) : fallback
  cache.set(key, { raw, value })
  return value
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

/** A localStorage-backed value that every component sees update together. */
export function useStored<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback)
  const set = useCallback(
    (next: T | null | ((prev: T) => T | null)) => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T | null)(read(key, fallback)) : next
      if (resolved === null) removeKey(key)
      else writeJson(key, resolved)
      window.dispatchEvent(new Event(EVENT))
    },
    // fallback is a module constant at each call site; key identifies the value.
    [key],
  )
  return [value, set] as const
}

export type SavedBoard = Record<string, { note: string; at: number }>
const EMPTY_BOARD: SavedBoard = {}

export function useSaved() {
  const [board, setBoard] = useStored<SavedBoard>(KEYS.saved, EMPTY_BOARD)
  const toggle = useCallback(
    (id: string) =>
      setBoard((prev) => {
        const next = { ...prev }
        if (next[id]) delete next[id]
        else next[id] = { note: '', at: Date.now() }
        return next
      }),
    [setBoard],
  )
  const setNote = useCallback((id: string, note: string) => setBoard((prev) => (prev[id] ? { ...prev, [id]: { ...prev[id], note } } : prev)), [setBoard])
  const clear = useCallback(() => setBoard(null), [setBoard])
  return { board, ids: Object.keys(board), toggle, setNote, clear, has: (id: string) => !!board[id] }
}

const EMPTY_DRAFT: BookingInput = {}
export const useBookingDraft = () => useStored<BookingInput>(KEYS.draft, EMPTY_DRAFT)

export type ConfirmedBooking = BookingInput & { reference: string; createdAt: number; roomNotes: Record<string, string> }
export const useBooking = () => useStored<ConfirmedBooking | null>(KEYS.booking, null)
