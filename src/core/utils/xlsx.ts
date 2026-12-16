type Cell = string | number

const escapeXml = (s: string) =>
  s
    // oxlint-disable-next-line no-control-regex -- karakter ini tidak sah di XML
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

export function crc32(bytes: Uint8Array) {
  let crc = ~0
  for (const byte of bytes) {
    crc ^= byte
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
  }
  return ~crc >>> 0
}

/** ZIP tanpa kompresi, cukup untuk membungkus XML sebuah .xlsx. */
function zip(files: Record<string, string>) {
  const encoder = new TextEncoder()
  const body: Uint8Array<ArrayBuffer>[] = []
  const directory: Uint8Array<ArrayBuffer>[] = []
  let offset = 0
  for (const [path, text] of Object.entries(files)) {
    const name = encoder.encode(path)
    const data = encoder.encode(text)
    const local = new DataView(new ArrayBuffer(30))
    const central = new DataView(new ArrayBuffer(46))
    local.setUint32(0, 0x04034b50, true)
    central.setUint32(0, 0x02014b50, true)
    central.setUint16(4, 20, true)
    // versi, tanggal 1-1-1980, CRC, ukuran, panjang nama: sama di kedua header
    for (const [view, at] of [
      [local, 4],
      [central, 6],
    ] as const) {
      view.setUint16(at, 20, true)
      view.setUint16(at + 8, 0x21, true)
      view.setUint32(at + 10, crc32(data), true)
      view.setUint32(at + 14, data.length, true)
      view.setUint32(at + 18, data.length, true)
      view.setUint16(at + 22, name.length, true)
    }
    central.setUint32(42, offset, true)
    body.push(new Uint8Array(local.buffer), name, data)
    directory.push(new Uint8Array(central.buffer), name)
    offset += 30 + name.length + data.length
  }
  const end = new DataView(new ArrayBuffer(22))
  end.setUint32(0, 0x06054b50, true)
  end.setUint16(8, directory.length / 2, true)
  end.setUint16(10, directory.length / 2, true)
  end.setUint32(
    12,
    directory.reduce((n, part) => n + part.length, 0),
    true,
  )
  end.setUint32(16, offset, true)
  return [...body, ...directory, new Uint8Array(end.buffer)]
}

const type = 'application/vnd.openxmlformats-officedocument.spreadsheetml'

/** Unduh .xlsx. */
export function downloadXlsx(filename: string, rows: Cell[][]) {
  const url = URL.createObjectURL(new Blob(buildXlsx(rows), { type: `${type}.sheet` }))
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url))
}

// shortcut: satu sheet, teks dan angka saja. Pakai pustaka xlsx bila butuh gaya atau rumus.
/** Isi file .xlsx. Teks ditulis sebagai inline string, jadi tidak pernah dibaca sebagai rumus. */
export function buildXlsx(rows: Cell[][]) {
  const cell = (v: Cell) =>
    typeof v === 'number'
      ? `<c><v>${v}</v></c>`
      : `<c t="inlineStr"><is><t xml:space="preserve">${escapeXml(v)}</t></is></c>`
  const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
  const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
  const pkg = 'http://schemas.openxmlformats.org/package/2006'
  return zip({
    '[Content_Types].xml': `<Types xmlns="${pkg}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${type}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${type}.worksheet+xml"/></Types>`,
    '_rels/.rels': `<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${main}" xmlns:r="${rel}"><sheets><sheet name="Riwayat Nota" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${main}"><cols><col min="1" max="5" width="20" customWidth="1"/></cols><sheetData>${rows.map((r) => `<row>${r.map(cell).join('')}</row>`).join('')}</sheetData></worksheet>`,
  })
}
