import type {StructureBuilder, StructureResolver} from 'sanity/structure'

// The two websites sit side by side at the top level. Everything for Hamptons
// Spotless is inside its own group; Hamptons Talent is a single page.
const singleton = (S: StructureBuilder, type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type).title(title))

const orderedList = (S: StructureBuilder, type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .schemaType(type)
    .child(
      S.documentTypeList(type)
        .title(title)
        .defaultOrdering([{field: 'order', direction: 'asc'}]),
    )

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Websites')
    .items([
      S.listItem()
        .title('Hamptons Spotless')
        .id('hamptonsSpotless')
        .child(
          S.list()
            .title('Hamptons Spotless')
            .items([
              singleton(S, 'siteSettings', 'Site Settings'),
              S.divider(),
              orderedList(S, 'service', 'Services'),
              orderedList(S, 'serviceArea', 'Service Areas'),
              orderedList(S, 'testimonial', 'Testimonials'),
            ]),
        ),
      singleton(S, 'talentPage', 'Hamptons Talent'),
    ])
