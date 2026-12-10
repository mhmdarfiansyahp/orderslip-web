// Cek cepat: node src/core/utils/slip-rules.check.ts
import assert from 'node:assert/strict'
import { formatWhatsApp, isValidWhatsApp, normalizeWhatsApp, totalQty } from './slip-rules.ts'

const item = (quantity: number, unitName = 'kg') => ({ lineType: 'Item', unitName, quantity })
const lines = [2, 1.5, 3, 2, 2, 2.5].map((q) => item(q))
const arisan = { lineType: 'Deduction', unitName: 'rp', quantity: -1 }
assert.equal(totalQty([...lines, arisan, item(1, 'RP')]), 13)

for (const input of ['0812-3456-7890', '812 3456 7890', '+62 812 3456 7890'])
  assert.equal(normalizeWhatsApp(input), '6281234567890')
assert.ok(isValidWhatsApp('6281234567890'))
assert.ok(!isValidWhatsApp('62812'))
assert.ok(!isValidWhatsApp('12025550123'))
assert.equal(formatWhatsApp('6281234567890'), '+62 812-3456-7890')
console.log('slip-rules OK')
