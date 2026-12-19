import Swal from 'sweetalert2'

// Drawer memakai <dialog> (top layer), jadi alert harus dipasang di dalamnya agar terlihat.
const target = () => document.querySelector<HTMLElement>('dialog[open]') ?? document.body
const base = { confirmButtonColor: 'var(--color-primary)', reverseButtons: true }

/** Sukses singkat. Dengan `undo`, tampil tombol "Urungkan" (5 detik). */
export async function alertSuccess(title: string, undo?: () => void, text?: string) {
  const result = await Swal.fire({
    ...base,
    target: target(),
    icon: 'success',
    iconColor: 'var(--color-success)',
    title,
    text,
    timer: undo ? 5000 : 2000,
    timerProgressBar: true,
    showConfirmButton: !!undo,
    showCancelButton: !!undo,
    confirmButtonText: 'OK',
    cancelButtonText: 'Urungkan',
    didOpen: (el) => {
      el.addEventListener('mouseenter', () => Swal.stopTimer())
      el.addEventListener('mouseleave', () => Swal.resumeTimer())
    },
  })
  if (undo && result.dismiss === Swal.DismissReason.cancel) undo()
}

export async function confirmDanger(title: string, text: string, confirmText: string) {
  const result = await Swal.fire({
    ...base,
    target: target(),
    icon: 'warning',
    iconColor: 'var(--color-warning)',
    title,
    text,
    showCancelButton: true,
    focusCancel: true,
    confirmButtonText: confirmText,
    cancelButtonText: 'Batal',
    confirmButtonColor: 'var(--color-danger)',
  })
  return result.isConfirmed
}

/** Password sementara ditampilkan sekali; klik di luar tidak menutupnya supaya tidak hilang sebelum disalin. */
export async function alertTemporaryPassword(password: string, firstName: string) {
  const html = document.createElement('div')
  const code = document.createElement('p')
  code.textContent = password
  code.className = 'mb-xs text-tile-title font-semibold tracking-wide text-text-strong select-all'
  const note = document.createElement('p')
  note.textContent = `Hanya ditampilkan sekali. Salin, lalu berikan ke ${firstName} secara pribadi.`
  html.append(code, note)

  await Swal.fire({
    ...base,
    target: target(),
    icon: 'success',
    iconColor: 'var(--color-success)',
    title: 'Password sementara dibuat',
    html,
    showCancelButton: true,
    cancelButtonText: 'Tutup',
    confirmButtonText: 'Salin password',
    allowOutsideClick: false,
    // Tombol tetap terbuka setelah menyalin; hanya labelnya berubah.
    preConfirm: async () => {
      try {
        await navigator.clipboard.writeText(password)
        const button = Swal.getConfirmButton()
        if (button) button.textContent = 'Tersalin'
      } catch {
        Swal.showValidationMessage('Tidak bisa menyalin. Pilih teks password lalu salin manual.')
      }
      return false
    },
  })
}

export async function alertError(text: string, retry?: () => void, title = 'Gagal') {
  const result = await Swal.fire({
    ...base,
    target: target(),
    icon: 'error',
    title,
    text,
    showCancelButton: !!retry,
    confirmButtonText: retry ? 'Coba lagi' : 'Tutup',
    cancelButtonText: 'Tutup',
  })
  if (retry && result.isConfirmed) retry()
}

export const alertSessionExpired = () =>
  Swal.fire({
    ...base,
    target: target(),
    icon: 'info',
    title: 'Sesi berakhir',
    text: 'Demi keamanan, silakan masuk lagi. Perubahan yang belum disimpan tidak ikut tersimpan.',
    confirmButtonText: 'Masuk lagi',
    allowOutsideClick: false,
    allowEscapeKey: false,
  })
