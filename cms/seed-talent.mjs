// Create the Hamptons Talent page in Sanity from seed/talent.json.
//
//   SANITY_PROJECT_ID=xxxx SANITY_WRITE_TOKEN=yyyy node seed-talent.mjs
//
// Only ever creates the one "talentPage" document. If it already exists it is left
// exactly as it is, and nothing else in the dataset is touched. The page starts hidden.

import {readFileSync} from 'node:fs'
import {createClient} from '@sanity/client'

const projectId = process.env.SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN

if (!projectId || !token) {
  console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN (an Editor token) before running.')
  process.exit(1)
}

const client = createClient({projectId, dataset, apiVersion: '2024-01-01', token, useCdn: false})
const page = JSON.parse(readFileSync(new URL('./seed/talent.json', import.meta.url), 'utf8'))

// Sanity needs a _key on every object in a list.
const withKeys = (items, prefix) => items.map((item, i) => ({_key: `${prefix}-${i + 1}`, ...item}))
page.sectors = withKeys(page.sectors, 'sector')
page.steps = withKeys(page.steps, 'step')

try {
  if (await client.getDocument('talentPage')) {
    console.log('The Hamptons Talent page already exists. Nothing changed.')
  } else {
    await client.createIfNotExists({_id: 'talentPage', _type: 'talentPage', ...page})
    console.log(`✓ Created the Hamptons Talent page in ${projectId}/${dataset} (hidden until switched on)`)
  }
} catch (err) {
  console.error('✗ Failed:', err.message)
  process.exit(1)
}
