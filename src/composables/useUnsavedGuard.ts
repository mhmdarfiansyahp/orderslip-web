import { onUnmounted } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import { confirmDanger } from './useAlert'

/** Tanya sebelum meninggalkan halaman dengan perubahan yang belum disimpan. */
export function useUnsavedGuard(dirty: () => boolean) {
  onBeforeRouteLeave((to) => {
    // Ke login (sesi habis atau keluar) tidak ditahan.
    if (!dirty() || to.name === 'login') return true
    return confirmDanger(
      'Tinggalkan tanpa menyimpan?',
      'Perubahan Anda akan hilang.',
      'Ya, tinggalkan',
    )
  })
  const beforeUnload = (e: BeforeUnloadEvent) => dirty() && e.preventDefault()
  window.addEventListener('beforeunload', beforeUnload)
  onUnmounted(() => window.removeEventListener('beforeunload', beforeUnload))
}
