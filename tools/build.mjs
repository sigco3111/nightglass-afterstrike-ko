import './pack.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { rolldown } from 'rolldown'
import { catalog } from '../source/iii/fx/catalog.mjs'
import { attackLabel } from '../source/ko.mjs'

const read = (path) => readFileSync(path, 'utf8')
mkdirSync('dist', { recursive: true })
await import('./export-markers.mjs')

async function bundle(input, format) {
  const viewer = format === 'iife'
  const build = await rolldown({ input, external: viewer ? [] : ['three'] })
  try {
    const { output } = await build.generate({ format, codeSplitting: false, minify: viewer })
    if (output.length !== 1) throw new Error('Expected a single output for ' + input)
    return output[0].code
  } finally {
    await build.close()
  }
}

const cards = catalog
  .map(({ id, index }) => {
    const [title] = attackLabel(id)
    const jpeg = readFileSync('source/iii/stills/' + id + '.jpg', 'base64')
    return `<button data-id="${id}" aria-label="${title} 재생">
    <img alt="" src="data:image/jpeg;base64,${jpeg}"><kbd>${index + 1}</kbd><b>${title}</b>
  </button>`
  })
  .join('')
const parts = {
  switcher: `@font-face{font-family:Afterstrike Korean;src:url(data:font/woff2;base64,${readFileSync('source/fonts/afterstrike-ko.woff2', 'base64')}) format('woff2');font-style:normal;font-weight:100 900;font-display:swap;unicode-range:U+1100-11FF,U+3130-318F,U+A960-A97F,U+AC00-D7FF}\n${read('source/collection.css')}`,
  styleII: read('source/style.css'),
  viewerII: read('source/template.html'),
  styleIII: read('source/iii/style.css'),
  viewerIII: read('source/iii/template.html').replace('{{cards}}', () => cards),
  licenses: ['LICENSE', 'docs/Three-LICENSE.txt', 'source/fonts/OFL.txt'].map(read).join('\n'),
  script: (await bundle('source/index.mjs', 'iife')).replaceAll('</script', '<\\/script')
}

function write(path, contents) {
  writeFileSync('dist/' + path, contents)
  console.log(path, Buffer.byteLength(contents), 'bytes')
}
write(
  'index.html',
  read('source/index.html').replace(/{{(\w+)}}/g, (_, name) => parts[name])
)
write('afterstrike-ii.mjs', await bundle('source/fx/kit.mjs', 'esm'))
write('afterstrike-iii.mjs', await bundle('source/iii/fx/kit.mjs', 'esm'))
