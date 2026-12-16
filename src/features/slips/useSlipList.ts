import { computed, onScopeDispose, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { alertError } from '@/composables/useAlert'
import { useAsync } from '@/composables/useAsync'
import { errorMessage } from '@/core/api/api-error'
import { downloadXlsx } from '@/core/utils/xlsx'
import { debounce } from '@/core/utils/debounce'
import { listAllSlips, listSlips } from '@/services/slip.service'
import type { SlipSummary } from '@/types/slip'

export const PAGE_SIZE = 10

/** Filter (di URL), data, dan ekspor Riwayat Nota. */
export function useSlipList() {
  const route = useRoute()
  const router = useRouter()
  const param = (key: string) => String(route.query[key] ?? '')

  /** Filter disimpan di URL. Ganti filter = kembali ke halaman 1. */
  function setQuery(changes: Record<string, string>) {
    const query = { ...route.query, page: '', ...changes }
    router.replace({ query: Object.fromEntries(Object.entries(query).filter(([, v]) => v)) })
  }

  const status = computed({
    get: () => param('status') || 'semua',
    set: (v) => setQuery({ status: v === 'semua' ? '' : v }),
  })
  const month = computed({
    get: () => param('from').slice(0, 7),
    set: (v) => {
      if (!v) return setQuery({ from: '', to: '' })
      const [y, m] = v.split('-').map(Number)
      setQuery({ from: `${v}-01`, to: `${v}-${new Date(y!, m!, 0).getDate()}` })
    },
  })
  const page = computed(() => Math.max(1, Number(param('page')) || 1))
  const search = ref(param('q'))
  watch(
    search,
    debounce((q: string) => setQuery({ q: q.trim() })),
  )

  // Tombol Back browser mengubah ?q=, kolom cari ikut.
  watch(
    () => param('q'),
    (q) => q !== search.value.trim() && (search.value = q),
  )

  // Di HP dan tablet daftar bertambah ("Muat 10 nota lagi"), di layar lebar berganti halaman.
  const media = window.matchMedia('(max-width: 1023.98px)')
  const isMobile = ref(media.matches)
  const onMedia = () => (isMobile.value = media.matches)
  media.addEventListener('change', onMedia)
  onScopeDispose(() => media.removeEventListener('change', onMedia))

  const dates = () => ({ from: param('from') || undefined, to: param('to') || undefined })
  const paymentStatus = () => (status.value === 'lunas' ? ('Paid' as const) : undefined)
  // "Belum dibayar" = semua yang belum Paid (termasuk DownPayment dan Credit), sama dengan
  // Ringkasan. API hanya menerima satu status, jadi tab itu disaring di sini.
  const matches = (s: SlipSummary) =>
    (status.value !== 'belum' || s.paymentStatus !== 'Paid') &&
    `${s.number} ${s.contactName}`.toLowerCase().includes(param('q').toLowerCase())

  const { data, error, loading, showSkeleton, reload } = useAsync(async (signal) => {
    const base = dates()
    const count = (p?: 'Paid') =>
      listSlips({ ...base, paymentStatus: p, pageSize: 1 }, signal).then((r) => r.totalCount)
    const filter = { ...base, paymentStatus: paymentStatus() }
    const end = page.value * PAGE_SIZE
    const start = isMobile.value ? 0 : end - PAGE_SIZE
    const slice = (all: SlipSummary[]) => ({ items: all.slice(start, end), totalCount: all.length })
    // API membatasi pageSize 100, lebih dari itu ambil semua halaman.
    const list =
      param('q') || status.value === 'belum' || (isMobile.value && end > 100)
        ? listAllSlips(filter, signal).then((all) => slice(all.filter(matches)))
        : listSlips(
            {
              ...filter,
              page: isMobile.value ? 1 : page.value,
              pageSize: isMobile.value ? end : PAGE_SIZE,
            },
            signal,
          )
    const [result, all, paid] = await Promise.all([list, count(), count('Paid')])
    return { ...result, counts: { all, unpaid: all - paid, paid } }
  })
  watch([() => route.fullPath, isMobile], () => route.path === '/slips' && reload())

  const exporting = ref(false)
  async function exportExcel() {
    exporting.value = true
    try {
      const all = await listAllSlips({ ...dates(), paymentStatus: paymentStatus() })
      downloadXlsx('riwayat-nota.xlsx', [
        ['No. Nota', 'Tanggal', 'Kepada Yth.', 'Total', 'Status'],
        ...all
          .filter(matches)
          .map((s) => [
            s.number,
            s.slipDate,
            s.contactName,
            s.total,
            s.paymentStatus === 'Paid' ? 'Lunas' : 'Belum dibayar',
          ]),
      ])
    } catch (e) {
      alertError(errorMessage(e), exportExcel)
    } finally {
      exporting.value = false
    }
  }
  const setPage = (p: number) => setQuery({ page: String(p) })
  const query = computed(() => param('q'))
  return {
    status,
    month,
    search,
    query,
    page,
    setPage,
    isMobile,
    data,
    error,
    loading,
    showSkeleton,
    reload,
    exporting,
    exportExcel,
  }
}
