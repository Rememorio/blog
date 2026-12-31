import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, relative } from 'node:path/posix'
import { marked } from 'marked'
import { parse, serializeOuter } from 'parse5'
import sharp from 'sharp'

const site = new URL('https://rememorio.github.io/blog/')
const output = 'dist/blog'
const cache = '.image-cache'
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0').filter(f => f && !f.startsWith('.'))
const images = new Map()
const active = new Set()
let encoded = 0
let bytes = 0

const recipes = {
  full: { webp: { quality: 92, smartSubsample: true } },
  thumb: { width: 720, webp: { quality: 88, smartSubsample: true } },
  legacy: { width: 1200, png: { palette: true, colours: 256, dither: 0.8, effort: 4 } },
  icon: { width: 64, png: {} },
}

function destination(file) {
  const path = output + '/' + file
  mkdirSync(dirname(path), { recursive: true })
  return path
}

function attr(node, name) {
  return node.attrs.find(a => a.name === name)?.value
}

function setAttrs(node, values) {
  node.attrs = node.attrs.filter(a => !Object.hasOwn(values, a.name))
  for (const [name, value] of Object.entries(values)) {
    if (value != null) node.attrs.push({ name, value: String(value) })
  }
}

function render(file) {
  const html = readFileSync(file, 'utf8')
  const page = new URL(file, site)
  let first = true
  const edits = []

  function visit(node) {
    const tag = node.tagName
    const icon = tag === 'link' && attr(node, 'rel') === 'icon'
    const share = tag === 'meta' && attr(node, 'property') === 'og:image'
    if (tag === 'img' || share || icon) {
      const key = share ? 'content' : icon ? 'href' : 'src'
      const ref = attr(node, key)
      const url = new URL(ref, page)
      const path = decodeURIComponent(url.pathname.slice(site.pathname.length))
      const image = images.get(path)
      if (!url.href.startsWith(site.href) || !image) throw new Error(file + ': missing image ' + ref)

      if (share) {
        setAttrs(node, { content: url.href })
      } else if (icon) {
        setAttrs(node, { href: relative(dirname(file), 'assets/favicon.png') + url.search })
      } else {
        const classes = attr(node.parentNode, 'class')?.split(/\s+/) ?? []
        const card = classes.includes('post-thumb') || classes.includes('series-card')
        const variant = card ? 'thumb' : 'full'
        const name = path.replace(/\.png$/, card ? '.thumb.webp' : '.webp')
        image.outputs.set(variant, name)
        const width = Math.min(image.width, recipes[variant].width ?? image.width)
        setAttrs(node, {
          src: relative(dirname(file), name) + url.search + url.hash,
          width, height: Math.round(image.height * width / image.width),
          loading: first ? 'eager' : 'lazy',
          fetchpriority: first ? 'high' : null,
          decoding: 'async',
        })
        first = false
      }
      edits.push([node.sourceCodeLocation.startTag, serializeOuter(node)])
    }
    for (const child of node.childNodes ?? []) visit(child)
  }

  // Rewrite only the affected tags. Keep code samples, inline scripts and whitespace intact.
  visit(parse(html, { sourceCodeLocationInfo: true }))
  let result = ''
  let cursor = 0
  edits.sort(([a], [b]) => a.startOffset - b.startOffset)
  for (const [{ startOffset, endOffset }, tag] of edits) {
    result += html.slice(cursor, startOffset) + tag
    cursor = endOffset
  }
  return result + html.slice(cursor)
}

// Pages used to render the README for each Go example directory via Jekyll.
function exampleIndex(file) {
  const dir = dirname(file)
  const body = marked.parse(readFileSync(file, 'utf8'))
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${basename(dir)} · Go Runtime</title>
<link rel="stylesheet" href="${relative(dir, 'hermes-agent/styles.css')}">
<main class="article-body" style="max-width: 960px; margin: auto; overflow-wrap: anywhere">
${body}
</main>
</html>`
}

async function publishImage(file, image) {
  const data = readFileSync(file)
  const digest = createHash('sha256').update(data)
  for (const [variant, target] of image.outputs) {
    const recipe = recipes[variant]
    const key = digest.copy().update(JSON.stringify([recipe, sharp.versions])).digest('hex')
    const saved = cache + '/' + key
    const path = destination(target)
    active.add(key)
    if (existsSync(saved)) {
      copyFileSync(saved, path)
    } else {
      let pipeline = sharp(data)
      if (recipe.width) pipeline = pipeline.resize({ width: recipe.width, withoutEnlargement: true })
      if (recipe.webp) pipeline = pipeline.webp(recipe.webp)
      else pipeline = pipeline.png(recipe.png)
      await pipeline.toFile(path)
      copyFileSync(path, saved)
      encoded++
    }
    bytes += statSync(path).size
  }
}

rmSync(output, { recursive: true, force: true })
mkdirSync(cache, { recursive: true })
for (const file of files) {
  if (file.endsWith('.png')) {
    const { width, height } = await sharp(file).metadata()
    const outputs = file === 'Eyjafjalla.png'
      ? new Map([['icon', 'assets/favicon.png']])
      : new Map([['legacy', file]])
    images.set(file, { width, height, outputs })
  }
  if (file === 'Eyjafjalla.png' || file === 'README.md' || file.startsWith('go-runtime/examples/') ||
      /\.(css|js)$|(^|\/)LICENSE$/.test(file)) {
    copyFileSync(file, destination(file))
    bytes += statSync(file).size
  }
}

for (const file of files) {
  const example = file.startsWith('go-runtime/examples/') && file.endsWith('/README.md')
  if (!example && !file.endsWith('.html')) continue
  const html = example ? exampleIndex(file) : render(file)
  writeFileSync(destination(example ? dirname(file) + '/index.html' : file), html)
  bytes += Buffer.byteLength(html)
}

sharp.concurrency(1)
const queue = images.entries()
await Promise.all(Array.from({ length: 3 }, async () => {
  for (const [file, image] of queue) await publishImage(file, image)
}))

for (const key of readdirSync(cache)) {
  if (/^[0-9a-f]{64}$/.test(key) && !active.has(key)) rmSync(cache + '/' + key)
}
console.log(`${images.size} PNG sources, ${encoded} encodes, ${(bytes / 1e6).toFixed(1)} MB in ${output}`)
if (bytes >= 900e6) throw new Error('Pages output reached the 900 MB budget')
if (bytes >= 750e6) console.warn('::warning::Pages output reached 750 MB')
