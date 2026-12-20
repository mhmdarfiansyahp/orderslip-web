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
        // shortcut: token yang sudah terbit tetap berlaku sampai 24 jam, hapus kalimat sesi bila backend memutus sesi langsung.
        `${user.name.split(' ')[0]} tidak bisa login di web maupun aplikasi HP sampai akunnya diaktifkan lagi. Data usaha dan nota tetap tersimpan. Sesi yang sedang berjalan berakhir paling lama dalam 24 jam.`,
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
