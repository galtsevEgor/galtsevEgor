// Every local link, picture, script and anchor of the published site has to exist.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const base = '/galtsevEgor/', pages = readdirSync('docs', { recursive: true }).map(p => p.replaceAll('\\', '/')).filter(p => p.endsWith('index.html') && !/^(demos|assets)\//.test(p))
const read = p => readFileSync(join('docs', p), 'utf8').replaceAll('<link rel="preconnect" href="/"', '')
const page = path => path === '' || path.endsWith('/') ? path + 'index.html' : path

test('the site has all its pages', () => assert.ok(pages.length >= 42, String(pages.length)))

test('local addresses lead somewhere', () => {
  const missing = new Set()
  for (const p of pages) for (const [, raw] of read(p).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?|mailto|data):|^#/.test(raw)) continue
    const [path, id] = raw.replace(/\?[^#]*/, '').split('#'), target = page(path.slice(base.length)), file = join('docs', target)
    if (!path.startsWith(base) || !existsSync(file) || !statSync(file).isFile()) missing.add(`${p}: ${raw}`)
    else if (id && !/^(demos|assets)\//.test(target) && !read(target).includes(`id="${id}"`)) missing.add(`${p}: ${raw}`)
  }
  assert.deepEqual([...missing], [])
})

test('links in the README exist on the site', () => {
  const missing = [...readFileSync('README.md', 'utf8').matchAll(/https:\/\/galtsevegor\.github\.io\/galtsevEgor\/([^"?#)\s]*)(?:\?(?:case=([a-z0-9-]+))?)?/g)]
    .filter(([, path, id]) => !existsSync(join('docs', page(path))) || (id && !existsSync(`docs/projects/${id}/index.html`))).map(m => m[0])
  assert.deepEqual(missing, [])
})
