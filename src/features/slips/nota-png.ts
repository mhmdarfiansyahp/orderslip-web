import { h, render } from 'vue'
import type { Slip } from '@/types/slip'
import NotaView from './components/NotaView.vue'

/** Unduh nota_NT-0025.png. */
export async function downloadNota(slip: Slip) {
  const link = document.createElement('a')
  link.href = await renderNota(slip)
  link.download = `nota_${slip.number}.png`
  link.click()
}

/** Data URL PNG selebar 1080 px, dari salinan NotaView di luar layar. */
export async function renderNota(slip: Slip) {
  const { toPng } = await import('html-to-image')
  const host = document.createElement('div')
  host.className = 'fixed top-0 -left-[10000px] w-160'
  host.setAttribute('aria-hidden', 'true')
  document.body.append(host)
  render(h(NotaView, { slip }), host)
  try {
    await document.fonts.ready
    const nota = host.firstElementChild as HTMLElement
    return await toPng(nota, {
      pixelRatio: 1080 / nota.offsetWidth,
      // Nota selalu di atas putih (token surface), apa pun tema halamannya.
      backgroundColor: getComputedStyle(document.documentElement)
        .getPropertyValue('--color-surface')
        .trim(),
    })
  } finally {
    render(null, host)
    host.remove()
  }
}
