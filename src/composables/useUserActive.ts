import { errorMessage } from '@/core/api/api-error'
import { setUserActive } from '@/services/admin.service'
import { alertError, alertSuccess, confirmDanger } from './useAlert'

/** Nonaktifkan butuh konfirmasi, aktifkan tidak. */
export function useUserActive(reload: () => unknown) {
  return async (user: { id: string; name: string }, active: boolean) => {
    if (
      !active &&
      !(await confirmDanger(
        `Nonaktifkan akun ${user.name}?`,
        `${user.name.split(' ')[0]} tidak bisa login di web maupun aplikasi HP sampai akunnya diaktifkan lagi. Data usaha dan nota tetap tersimpan.`,
        'Ya, nonaktifkan',
      ))
    )
      return
    try {
      await setUserActive(user.id, active)
      await reload()
      alertSuccess(`Akun ${user.name} ${active ? 'diaktifkan' : 'dinonaktifkan'}`)
    } catch (e) {
      alertError(errorMessage(e))
    }
  }
}
