/* AUTO-GENERATED copy of cms/talent-data.mjs by scripts/build-template.mjs. Do not edit. */
// Turns the "talentPage" Sanity document into the values template/talent.njk prints.
//
// Used in two places, so the website and the Studio preview can't drift apart:
//   - cms/build.mjs (the website build)
//   - cms/studio/src/renderPreview.ts, through a copy made by studio/scripts/build-template.mjs
//
// No Node or browser APIs in here: it has to run in both.

export const TALENT_URL = 'https://hamptonstalent.com/'

const esc = (text) =>
  String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '’')
    .trim()

// Joins the last two words, so no paragraph ends on one word alone.
const tieTail = (html) =>
  html.replace(/(\S+)\s+(\S+)$/, (_, a, b) =>
    /-/.test(a + b) ? `<span class="nowrap">${a} ${b}</span>` : `${a}&nbsp;${b}`,
  )

const text = (value) => tieTail(esc(value))

// Section intros also hold their last four words together on desktop.
const intro = (value) => {
  const words = esc(value).split(/\s+/).filter(Boolean)
  if (words.length < 8) return tieTail(words.join(' '))
  const tail = words.splice(-4)
  return `${words.join(' ')} <span class="keep-4">${tail.slice(0, 3).join(' ')}&nbsp;${tail[3]}</span>`
}

// Headlines: "|" is a line break. In the hero the second one is skipped where the
// headline sits on two lines. Small joining words stay with the next word.
const heading = (value) => {
  const parts = esc(value).split('|').map((p) => p.trim()).filter(Boolean)
  return parts
    .map((part, i) => {
      const line = part.replace(/(^|\s)(to|by|of|in|a|an|and|the)\s+/gi, '$1$2&nbsp;')
      if (i === parts.length - 1) return line
      return line + (i > 0 ? ' <br class="m3">' : ' <br>')
    })
    .join('')
}

const list = (value) => (Array.isArray(value) ? value.filter(Boolean) : [])
const pad = (n) => String(n).padStart(2, '0')

const HERO_STYLES = ['none', 'photo', 'split', 'people']
const DEFAULT_IMAGES = {
  photo: {
    src: 'assets/talent/hero-walk.jpg',
    alt: 'A woman with a tablet and a man in a tool belt talking as they walk up a garden path',
    position: '100% 50%', // both people stay in the narrower phone crop
  },
  split: {
    src: 'assets/talent/hero-housekeeper.jpg',
    alt: 'A housekeeper smiling in a bright kitchen, cloth in hand',
  },
  break: {
    src: 'assets/talent/shingle-house.jpg',
    alt: 'A shingled house with a porch, white hydrangeas, a lawn and a pool',
    position: '15% 50%',
  },
}

/**
 * @param raw           the talentPage document
 * @param opts.imageUrl (sanityImage) => url
 * @param opts.preview  true in the Studio preview and local previews: keeps the page
 *                      out of search and shows the form before it is connected
 */
export function buildTalentData(raw, {imageUrl, preview = false} = {}) {
  const d = raw || {}
  const image = (img, fallback) =>
    img && img.asset && imageUrl ? {src: imageUrl(img), alt: img.alt || fallback.alt} : {...fallback}
  const heroStyle = HERO_STYLES.includes(d.heroStyle) ? d.heroStyle : 'photo'

  const audience = (a) => ({
    label: a?.label,
    heading: heading(a?.heading),
    paragraphs: list(a?.paragraphs).map(text),
    points: list(a?.points).map(text),
    linkText: text(a?.linkText),
  })

  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'EmploymentAgency',
      name: 'Hamptons Talent',
      url: TALENT_URL,
      description: d.seoDescription,
      telephone: d.phoneTel,
      ...(d.email ? {email: d.email} : {}),
      areaServed: ['The Hamptons, NY', 'Long Island, NY'],
      parentOrganization: {
        '@type': 'LocalBusiness',
        name: 'Hamptons Spotless Services',
        url: 'https://hamptonsspotless.com/',
      },
    },
    null,
    2,
  ).replace(/</g, '\\u003c')

  return {
    t: {
      preview,
      url: TALENT_URL,
      phoneDisplay: d.phoneDisplay,
      phoneTel: d.phoneTel,
      email: d.email,

      heroStyle,
      heroLabel: d.heroLabel,
      heroHeading: heading(d.heroHeading),
      heroText: intro(d.heroText),
      heroHiringButton: d.heroHiringButton,
      heroCandidateButton: d.heroCandidateButton,
      heroImage: image(d.heroImage, DEFAULT_IMAGES[heroStyle] || DEFAULT_IMAGES.photo),

      employers: audience(d.employers),
      candidates: audience(d.candidates),

      sectorsLabel: d.sectorsLabel,
      sectorsHeading: heading(d.sectorsHeading),
      sectorsIntro: intro(d.sectorsIntro),
      sectors: list(d.sectors).map((s, i) => ({number: pad(i + 1), title: s.title, text: text(s.description)})),

      permanentLabel: d.permanentLabel,
      permanentHeading: heading(d.permanentHeading),
      permanentParagraphs: list(d.permanentParagraphs).map(intro),
      permanentLine: esc(d.permanentLine).split(/\.\s*/).filter(Boolean), // one star before each phrase
      talkHeading: heading(d.talkHeading),
      talkText: intro(d.talkText),
      talkButton: d.talkButton,

      clientsLabel: d.clientsLabel,
      clientsHeading: heading(d.clientsHeading),
      clientsParagraphs: list(d.clientsParagraphs).map(text),
      clientsListIntro: d.clientsListIntro,
      clients: list(d.clients),
      breakImage: image(d.breakImage, DEFAULT_IMAGES.break),

      processLabel: d.processLabel,
      processHeading: heading(d.processHeading),
      processIntro: intro(d.processIntro),
      steps: list(d.steps).map((s, i) => ({number: pad(i + 1), title: s.title, text: text(s.description)})),
      processLine: intro(d.processLine),

      contactLabel: d.contactLabel,
      formAction: d.formAction,
      showForm: Boolean(d.formAction) || preview,
      sentHeading: d.sentHeading,
      sentHiring: text(d.sentHiring),
      sentCandidate: text(d.sentCandidate),

      footerCopyright: d.footerCopyright,
      seoTitle: d.seoTitle,
      seoDescription: d.seoDescription,
    },
    jsonLd,
  }
}
