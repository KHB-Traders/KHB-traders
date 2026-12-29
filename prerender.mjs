import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

// Generate the same component tree as the client, without running a server in production.
await build({ build: { ssr: 'src/App.jsx', outDir: 'dist-ssr' } })
const { default: App } = await import('./dist-ssr/App.js')
const html = await readFile('dist/index.html', 'utf8')
if (!html.includes('<!--homepage-->')) throw new Error('Missing homepage mount point')
await writeFile('dist/index.html', html.replace('<!--homepage-->', () => renderToString(createElement(App))))
