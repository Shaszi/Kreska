/**
 * Adres powrotu po logowaniu pochodzi ze stanu routera, więc trzeba go traktować jak
 * dane z zewnątrz. Dopuszczamy wyłącznie ścieżki wewnętrzne.
 *
 * Parser URL traktuje odwrotny ukośnik jak separator i usuwa tabulatory oraz końce linii.
 */
export function safeRedirect(from: unknown): string {
  if (typeof from !== 'string' || !from.startsWith('/') || from.startsWith('//')) return '/app'
  return /[\\\r\n\t]/.test(from) ? '/app' : from
}
