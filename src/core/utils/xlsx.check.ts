// Jalankan: node src/core/utils/xlsx.check.ts
import assert from 'node:assert/strict'
import { buildXlsx, crc32 } from './xlsx.ts'

assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926)
const file = Buffer.concat(buildXlsx([['=SUM(1)', '<&>', 5]]))
assert.equal(file.readUInt32LE(0), 0x04034b50)
assert.equal(file.readUInt32LE(file.length - 22), 0x06054b50)
assert.ok(file.includes('<t xml:space="preserve">=SUM(1)</t>'))
assert.ok(file.includes('&lt;&amp;&gt;'))
assert.ok(file.includes('<c><v>5</v></c>'))
console.log('xlsx OK')
