import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'

const base = '/PetPanic/'
const html = readFileSync('dist/index.html', 'utf8')
const assets = [...html.matchAll(/<(?:link|script)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map(match => match[1])

for (const extension of ['.js', '.css', '.svg']) {
  assert(assets.some(path => path.endsWith(extension)), 'Missing built ' + extension + ' reference')
}
for (const path of assets) {
  assert(path.startsWith(base), 'Wrong GitHub Pages path: ' + path)
  const file = 'dist/' + path.slice(base.length)
  assert(statSync(file).size > 0, 'Empty asset: ' + file)
  if (path.endsWith('.css')) {
    const css = readFileSync(file, 'utf8')
    assert(!css.includes('@tailwind') && css.includes('.min-h-screen'), 'Start screen utilities missing')
  }
}
console.log('Verified GitHub Pages assets under ' + base)
