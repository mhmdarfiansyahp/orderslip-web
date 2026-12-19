import { errorMessage } from '@/core/api/api-error'
import { resetUserPassword } from '@/services/admin.service'
import { alertError, alertTemporaryPassword, confirmDanger } from './useAlert'

/** Reset butuh konfirmasi; password sementara hanya ditampilkan sekali. */
export function useResetPassword() {
  return async (user: { id: string; name: string }) => {
    const firstName = user.name.split(' ')[0]!
    const ok = await confirmDanger(
      `Reset password ${user.name}?`,
      `Password lama tidak bisa dipakai lagi. ${firstName} mendapat password sementara dan wajib menggantinya saat login berikutnya.`,
      'Ya, reset password',
    )
    if (!ok) return
    try {
      const { temporaryPassword } = await resetUserPassword(user.id)
      await alertTemporaryPassword(temporaryPassword, firstName)
    } catch (e) {
      alertError(errorMessage(e))
    }
  }
}
