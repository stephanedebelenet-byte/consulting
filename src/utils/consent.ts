import { getFlag, setFlag } from './localFlags'

// Choix du visiteur sur la mesure d'audience. L'ancien indicateur
// (nxt_cookie_ack) signifiait « bandeau lu », pas un accord : il n'est pas repris.
const KEY = 'nxt_consent'
const OPEN_EVENT = 'nxt:open-consent'

export function hasChosen(): boolean {
  const value = getFlag(KEY)
  return value === 'granted' || value === 'denied'
}

export function hasConsent(): boolean {
  return getFlag(KEY) === 'granted'
}

export function setConsent(choice: 'granted' | 'denied'): void {
  setFlag(KEY, choice)
}

/** Rouvre le bandeau (page Confidentialité). */
export function openConsent(): void {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

export function onOpenConsent(callback: () => void): () => void {
  window.addEventListener(OPEN_EVENT, callback)
  return () => window.removeEventListener(OPEN_EVENT, callback)
}
