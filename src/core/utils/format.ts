const number = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 })
export const formatNumber = (n: number) => number.format(n)
export const rupiah = (n: number) => `${n < 0 ? '−' : ''}Rp ${number.format(Math.abs(n))}`

/** "2026-11-21" dibaca sebagai tanggal lokal, bukan UTC. */
const toDate = (s: string) => new Date(s.length === 10 ? `${s}T00:00:00` : s)
const date = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat('id-ID', options)
  return (s: string) => f.format(toDate(s))
}
export const longDate = date({ day: 'numeric', month: 'long', year: 'numeric' })
export const shortDate = date({ day: 'numeric', month: 'short', year: 'numeric' })
export const clock = (s: string) => stamp(s).slice(11, 16)
export const dateTime = date({
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})
/** "Hari ini, 20:16", "Kemarin, 18:40", atau "5 Des 2026, 09:12" (jam dengan titik dua, seperti desain). */
export function lastSeen(s: string) {
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const when = toDate(s)
  const diff = Math.round((day(new Date()) - day(when)) / 864e5)
  const time = stamp(when).slice(11, 16)
  return `${diff === 0 ? 'Hari ini' : diff === 1 ? 'Kemarin' : shortDate(s)}, ${time}`
}
export const weekdayDate = date({
  weekday: 'short',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
export const weekdayLongDate = date({
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
/** "21/11/2026 21:38:39", jam cetak di nota. */
export function stamp(s: string | Date = new Date()) {
  const d = typeof s === 'string' ? toDate(s) : s
  const two = (n: number) => String(n).padStart(2, '0')
  return `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`
}
export const monthName = (year: number, month: number, style: 'long' | 'short' = 'long') =>
  new Intl.DateTimeFormat('id-ID', { month: style }).format(new Date(year, month - 1, 1))

/** 12 bulan terakhir, terbaru dulu: value "2026-11". */
export function recentMonths(now = new Date()) {
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const [year, month] = [d.getFullYear(), d.getMonth() + 1]
    return {
      value: `${year}-${String(month).padStart(2, '0')}`,
      label: `${monthName(year, month)} ${year}`,
    }
  })
}

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
