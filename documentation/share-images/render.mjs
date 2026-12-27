// Renders the share images (1200 x 630). The images of the theme go to src/assets/images,
// the ones for pages that are edited in Ghost go to documentation/share-images/ghost-pages.
// Run: node documentation/share-images/render.mjs   (CHROME_PATH overrides the browser)
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { pages } from './pages.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const themeImages = resolve(here, '../../src/assets/images')
const ghostImages = join(here, 'ghost-pages')
mkdirSync(ghostImages, { recursive: true })
const port = 9378
const browser = spawn(process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files',
    `--user-data-dir=${mkdtempSync(join(tmpdir(), 'share-'))}`, 'about:blank'
], { stdio: 'ignore' })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
try {
    let target
    for (let i = 0; i < 60 && !target; i++) {
        await wait(250)
        try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page') } catch { /* not ready yet */ }
    }
    if (!target) throw new Error('The browser did not start')
    const socket = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise((done) => (socket.onopen = done))
    const waiting = new Map()
    let id = 0
    socket.onmessage = (event) => { const m = JSON.parse(event.data); waiting.get(m.id)?.(m.result) }
    const send = (method, params = {}) => new Promise((done) => { waiting.set(++id, done); socket.send(JSON.stringify({ id, method, params })) })
    const open = async (file) => { await send('Page.navigate', { url: pathToFileURL(join(here, file)).href }); await wait(700); await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true }) }
    const save = async (file) => writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
    await send('Page.enable')
    await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
    for (const name of ['home', 'start']) { await open(`${name}.html`); await save(join(themeImages, `share-${name}.png`)) }
    await open('page.html')
    for (const page of pages) {
        const { value } = (await send('Runtime.evaluate', { expression: `show(${JSON.stringify(page)})`, returnByValue: true })).result
        if (value.over) { console.error(`${page.name}: the text does not fit`); process.exitCode = 1 }
        await wait(60)
        await save(join(page.ghost ? ghostImages : themeImages, `share-${page.name}.png`))
    }
    console.log(`${pages.length + 2} images`)
    socket.close()
} finally {
    browser.kill()
}
