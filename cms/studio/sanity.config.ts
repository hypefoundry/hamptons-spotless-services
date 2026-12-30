import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {EyeOpenIcon} from '@sanity/icons'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {PreviewTool} from './src/PreviewTool'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'bbackimq'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

// siteSettings and talentPage are singletons — they should not be creatable or deletable as
// multiple documents, so hide it from the global "Create new" menu.
const singletonTypes = new Set(['siteSettings', 'talentPage'])

export default defineConfig({
  name: 'default',
  title: 'Hamptons Spotless Services',

  projectId,
  dataset,

  plugins: [structureTool({structure}), visionTool()],

  // Adds a top-level "Preview" tab that renders the live site from the
  // current (draft) content — see unpublished edits before publishing.
  tools: (prev) => [
    ...prev,
    {name: 'preview', title: 'Preview', icon: EyeOpenIcon, component: PreviewTool},
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter(
          (templateItem) => !singletonTypes.has(templateItem.templateId),
        )
      }
      return prev
    },
    actions: (prev, {schemaType}) => {
      if (singletonTypes.has(schemaType)) {
        return prev.filter(
          ({action}) =>
            action && ['publish', 'discardChanges', 'restore'].includes(action),
        )
      }
      return prev
    },
  },
})
