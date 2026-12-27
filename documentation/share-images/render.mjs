// Renders the share images (1200 x 630) into src/assets/images.
// Run: node documentation/share-images/render.mjs   (CHROME_PATH overrides the browser)
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
for (const name of ['home', 'start']) {
    const out = resolve(here, `../../src/assets/images/share-${name}.png`)
    execFileSync(chrome, [
        '--headless=new', '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files',
        `--user-data-dir=${mkdtempSync(join(tmpdir(), 'share-'))}`, '--window-size=1200,630',
        '--virtual-time-budget=3000', `--screenshot=${out}`, pathToFileURL(join(here, `${name}.html`)).href
    ], { stdio: 'ignore', timeout: 30000 })
    console.log(out)
}
