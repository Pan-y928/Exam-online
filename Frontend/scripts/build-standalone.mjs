import { readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')
const publicDir = path.join(rootDir, 'public')
const outputPath = path.join(distDir, 'stc-trial-test-standalone.html')

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function getMimeType(filename) {
  const extension = path.extname(filename).toLowerCase()

  if (extension === '.svg') return 'image/svg+xml'
  if (extension === '.png') return 'image/png'
  if (extension === '.jpg' || extension === '.jpeg') return 'image/jpeg'
  if (extension === '.webp') return 'image/webp'
  if (extension === '.gif') return 'image/gif'

  return 'application/octet-stream'
}

function toDataUrl(filename, content) {
  const mimeType = getMimeType(filename)

  if (mimeType === 'image/svg+xml') {
    return `data:${mimeType};utf8,${encodeURIComponent(content.toString('utf8'))}`
  }

  return `data:${mimeType};base64,${content.toString('base64')}`
}

async function inlinePublicAssetReferences(source) {
  let nextSource = source
  const publicFiles = await readdir(publicDir)

  for (const filename of publicFiles) {
    const filePath = path.join(publicDir, filename)
    const content = await readFile(filePath)
    const dataUrl = toDataUrl(filename, content)
    const assetPathPattern = new RegExp(escapeRegExp(`/${filename}`), 'g')

    nextSource = nextSource.replace(assetPathPattern, dataUrl)
  }

  return nextSource
}

async function buildStandaloneHtml() {
  const indexPath = path.join(distDir, 'index.html')
  let html = await readFile(indexPath, 'utf8')

  html = await inlinePublicAssetReferences(html)

  html = html.replace(/<link rel="modulepreload"[^>]+>\n?/g, '')

  const stylesheetMatches = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)]

  for (const match of stylesheetMatches) {
    const tag = match[0]
    const href = match[1]
    const cssPath = path.join(distDir, href.replace(/^\//, ''))
    const css = await readFile(cssPath, 'utf8')

    html = html.replace(tag, () => `<style>\n${css}\n</style>`)
  }

  const scriptMatches = [...html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g)]
  const inlineScripts = []

  for (const match of scriptMatches) {
    const tag = match[0]
    const src = match[1]
    const jsPath = path.join(distDir, src.replace(/^\//, ''))
    let js = await readFile(jsPath, 'utf8')

    js = await inlinePublicAssetReferences(js)
    js = js.replaceAll('</script>', '<\\/script>')

    html = html.replace(tag, '')
    inlineScripts.push(`<script>\n${js}\n</script>`)
  }

  if (inlineScripts.length > 0) {
    html = html.replace('</body>', () => `${inlineScripts.join('\n')}\n</body>`)
  }

  await writeFile(outputPath, html)
  console.log(`Standalone HTML written to ${outputPath}`)
}

await buildStandaloneHtml()
