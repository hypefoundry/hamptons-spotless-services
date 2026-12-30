// Precompile the site template (cms/template/index.njk) into a browser-safe
// module the in-Studio Preview tab can render without the Nunjucks compiler
// (which needs eval and can't run in the bundled Studio).
//
// Runs automatically before `npm run dev|build|deploy` (see package.json).

import nunjucks from 'nunjucks'
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname, join, resolve} from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const templates = ['index.njk', 'talent.njk']
const templateDir = resolve(__dirname, '..', '..', 'template')
const outDir = resolve(__dirname, '..', 'src', 'generated')
const outFile = join(outDir, 'templatePrecompiled.js')

// Precompile with the same options the production build uses (autoescape on).
const env = new nunjucks.Environment([], {autoescape: true, trimBlocks: false, lstripBlocks: false})
const compiled = templates
  .map((name) => nunjucks.precompileString(readFileSync(join(templateDir, name), 'utf8'), {name, env}))
  .join('\n')

mkdirSync(outDir, {recursive: true})
writeFileSync(
  outFile,
  '/* AUTO-GENERATED from cms/template/*.njk by scripts/build-template.mjs. Do not edit. */\n' +
    '/* eslint-disable */\n' +
    compiled +
    '\n',
)

// The Talent page's data step is shared with the website build. Copied in, so the Studio
// bundle doesn't import from outside its own folder.
writeFileSync(
  join(outDir, 'talentData.mjs'),
  '/* AUTO-GENERATED copy of cms/talent-data.mjs by scripts/build-template.mjs. Do not edit. */\n' +
    readFileSync(resolve(__dirname, '..', '..', 'talent-data.mjs'), 'utf8'),
)

console.log(`✓ Precompiled ${templates.join(', ')} -> ${outFile}`)
