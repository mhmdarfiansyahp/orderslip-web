import { ref } from 'vue'
import { errorMessage } from '@/core/api/api-error'
import { clock, weekdayLongDate } from '@/core/utils/format'
import { markPaid, markUnpaid } from '@/services/slip.service'
import { alertError, alertSuccess } from './useAlert'

/** Tandai lunas satu klik, dengan "Urungkan". `reload` memuat ulang data halaman. */
export function useMarkPaid(reload: () => unknown) {
  const busyId = ref('')

  async function run(id: string, action: (id: string) => Promise<void>) {
    busyId.value = id
    try {
      await action(id)
      await reload()
      return true
    } catch (e) {
      alertError(errorMessage(e))
      return false
    } finally {
      busyId.value = ''
    }
  }

  async function pay(slip: { id: string; number: string }) {
    if (await run(slip.id, markPaid))
      alertSuccess(
        `${slip.number} ditandai lunas`,
        () => run(slip.id, markUnpaid),
        `Dibayar ${weekdayLongDate(new Date().toISOString())}, ${clock(new Date().toISOString())}. Status nota di riwayat dan ringkasan sudah diperbarui.`,
      )
  }

  async function unpay(slip: { id: string; number: string }) {
    if (await run(slip.id, markUnpaid)) alertSuccess(`Lunas ${slip.number} dibatalkan`)
  }

  return { busyId, pay, unpay }
}
