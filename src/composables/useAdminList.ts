import { computed, ref, watch } from 'vue'
import { debounce } from '@/core/utils/debounce'
import type { AdminList, AdminQuery } from '@/types/admin'
import { useAsync } from './useAsync'

/** Daftar admin: tab status, cari, dan halaman di sisi server. */
export function useAdminList<T>(fetch: (query: AdminQuery) => Promise<AdminList<T>>) {
  const tab = ref('all')
  const search = ref('')
  const q = ref('')
  const page = ref(1)

  const state = useAsync(() =>
    fetch({
      status: tab.value === 'all' ? undefined : (tab.value as AdminQuery['status']),
      q: q.value || undefined,
      page: page.value,
    }),
  )
  watch(
    search,
    debounce((v: string) => (q.value = v.trim())),
  )
  watch([tab, q], () => {
    if (page.value === 1) state.reload()
    else page.value = 1
  })
  watch(page, state.reload)

  const tabs = (inactiveLabel: string) =>
    computed(() => {
      const c = state.data.value?.counts
      return [
        { value: 'all', label: 'Semua', count: c ? c.all : '–' },
        { value: 'active', label: 'Aktif', count: c ? c.active : '–' },
        { value: 'inactive', label: inactiveLabel, count: c ? c.inactive : '–' },
      ]
    })

  return { ...state, tab, search, q, page, tabs }
}
