import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parse } from 'parse5'
import sharp from 'sharp'

const root = 'dist/blog/'
const site = 'https://rememorio.github.io/blog/'
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0')

function scan(file) {
  const images = []
  const links = []
  let share
  function visit(node) {
    if (node.attrs) {
      const a = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]))
      if (node.tagName === 'img') images.push(a)
      if (a.property === 'og:image') share = a.content
      if (a.href) links.push(a.href)
      if (a.src) links.push(a.src)
    }
    node.childNodes?.forEach(visit)
  }
  visit(parse(readFileSync(file, 'utf8')))
  return { images, links, share }
}

test('page links, localized artwork, loading order and share URLs', async () => {
  for (const file of files.filter(f => f.endsWith('.html'))) {
    const source = scan(file)
    const page = scan(root + file)
    const url = new URL(file, site)
    for (const link of page.links) {
      const dest = new URL(link, url)
      if (!dest.href.startsWith(site)) continue
      const path = decodeURIComponent(dest.pathname.slice('/blog/'.length))
      assert.ok(existsSync(root + path + (dest.pathname.endsWith('/') ? 'index.html' : '')), file + ' → ' + link)
    }
    assert.equal(page.share, source.share && new URL(source.share, url).href, file)
    assert.equal(page.images.length, source.images.length, file)
    for (const [i, img] of page.images.entries()) {
      const original = source.images[i]
      const webp = new URL(img.src, url)
      assert.equal(webp.href.replace(/(?:\.thumb)?\.webp(?=[?#]|$)/, '.png'), new URL(original.src, url).href, file)
      assert.equal(img.alt, original.alt, file)
      assert.equal(img.loading, i ? 'lazy' : 'eager', file)
      assert.equal(img.fetchpriority, i ? undefined : 'high', file)
      const path = decodeURIComponent(webp.pathname.slice('/blog/'.length))
      const { format, width, height } = await sharp(root + path).metadata()
      assert.equal(format, 'webp', path)
      assert.equal(width, Number(img.width), path)
      assert.equal(height, Number(img.height), path)
      if (file === 'zh/index.html' || file === 'en/index.html') {
        assert.equal(path.endsWith('.thumb.webp'), i > 0, path)
        if (i) assert.ok(width <= 720, path)
      }
    }
  }
})

test('original PNG paths, favicons and Go example indexes', async () => {
  for (const file of files.filter(f => f.endsWith('.png'))) {
    const meta = await sharp(root + file).metadata()
    assert.equal(meta.format, 'png', file)
    if (file !== 'Eyjafjalla.png') assert.ok(meta.width <= 1200, file)
  }
  assert.equal((await sharp(root + 'assets/favicon.png').metadata()).width, 64)
  for (const file of files.filter(f => /^go-runtime\/examples\/[^/]+\/README\.md$/.test(f))) {
    assert.ok(existsSync(root + file.replace(/README\.md$/, 'index.html')), file)
  }
})
