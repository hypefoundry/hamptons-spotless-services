import {useCallback, useEffect, useState} from 'react'
import {useClient} from 'sanity'
import {Box, Button, Card, Flex, Spinner, Text} from '@sanity/ui'
import {renderPreviewHtml, renderTalentPreviewHtml} from './renderPreview'

const GROQ = `{
  "site": *[_type == "siteSettings"][0],
  "services": *[_type == "service"] | order(order asc){title, description, showInContactForm},
  "serviceAreas": *[_type == "serviceArea"] | order(order asc){name, region},
  "testimonials": *[_type == "testimonial"] | order(order asc){quote, attribution},
  "talent": *[_type == "talentPage"][0]
}`

export function PreviewTool() {
  const client = useClient({apiVersion: '2024-01-01'})

  const [page, setPage] = useState<'spotless' | 'talent'>('spotless')
  const [html, setHtml] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      // Fetch with the draft perspective (shows unpublished edits merged over
      // published). The name changed across client versions, so try both.
      let raw: any
      try {
        raw = await client.withConfig({perspective: 'drafts' as any}).fetch(GROQ)
      } catch {
        raw = await client.withConfig({perspective: 'previewDrafts' as any}).fetch(GROQ)
      }
      setHtml(page === 'talent' ? renderTalentPreviewHtml(raw, client) : renderPreviewHtml(raw, client))
      setError(null)
    } catch (e: any) {
      setError(e?.message || String(e))
    } finally {
      setLoading(false)
    }
  }, [client, page])

  useEffect(() => {
    load()
    const id = setInterval(load, 5000) // keep the preview roughly live
    return () => clearInterval(id)
  }, [load])

  return (
    <Flex direction="column" style={{position: 'absolute', inset: 0}}>
      <Card padding={3} borderBottom tone="transparent">
        <Flex align="center" gap={3}>
          <Text size={1} weight="semibold">
            Draft preview
          </Text>
          <Text size={1} muted>
            {loading ? 'Loading…' : 'Shows unpublished edits. Updates every few seconds.'}
          </Text>
          <Box flex={1} />
          <Button text="Hamptons Spotless" mode={page === 'spotless' ? 'default' : 'ghost'} fontSize={1} onClick={() => setPage('spotless')} />
          <Button text="Hamptons Talent" mode={page === 'talent' ? 'default' : 'ghost'} fontSize={1} onClick={() => setPage('talent')} />
          {loading && <Spinner muted />}
          <Button text="Refresh" mode="ghost" fontSize={1} onClick={load} />
        </Flex>
      </Card>
      <Box flex={1} style={{position: 'relative'}}>
        {error ? (
          <Card padding={4} tone="critical">
            <Text size={1}>Preview error: {error}</Text>
          </Card>
        ) : (
          <iframe
            title="Site preview"
            srcDoc={html}
            // allow-scripts so the carousel/menu run; no allow-forms so the
            // contact form can't actually submit from the preview.
            sandbox="allow-scripts allow-same-origin"
            style={{border: 'none', width: '100%', height: '100%', display: 'block', background: '#fff'}}
          />
        )}
      </Box>
    </Flex>
  )
}
