/**
 * A7s custom-event helper. One place so a blocked or missing tracker can never
 * break the app: the call is fire-and-forget and errors are swallowed.
 * Page views are counted by the script itself — never call a7s() for those.
 */
export function track(name: string, props?: Record<string, string | number | boolean>) {
  try {
    window.a7s?.(name, props)
  } catch {
    // tracker blocked or not loaded yet — the queue stub keeps the call safe
  }
}

declare global {
  interface Window {
    a7s?: (name: string, props?: Record<string, string | number | boolean>) => void
  }
}
