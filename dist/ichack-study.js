const media = './assets/projects/ichack/';
const figure = (file, width, height, caption, wide = false) => ({
  src: `${media}${file}`, width, height, caption, wide
});
// Reuse the theme-aware ink treatment: transparent backing, black on light
// pages and light ink on dark pages, including the full-size image viewer.
const inkFigure = (file, width, height, caption, wide = false) => ({
  ...figure(file, width, height, caption, wide),
  background: 'transparent', borderless: true, inkDrawing: true
});
const transparentFigure = (file, width, height, caption, wide = false) => ({
  ...figure(file, width, height, caption, wide),
  background: 'transparent', borderless: true, transparentArt: true
});

export const ichackHero = {
  hero: `${media}cover-1600.avif`,
  heroAlt: 'IC Hack 2026 opening keynote, with the event identity projected above the audience',
  heroFit: 'contain'
};

export const ichackMetadata = {
  name: 'ICHACK',
  discTitle: 'ICHACK',
  discSubtitle: 'IC HACK 26 · BRAND IDENTITY',
  year: '2026',
  category: 'Branding / Merchandise Design',
  role: 'Brand Systems Lead / Visual Designer',
  cover: `${media}cover-1600.avif`,
  coverCrop: {zoom: 1, positionX: .85, positionY: .5},
  overview: 'A fantasy-themed identity for a 48-hour student hackathon',
  description: 'An event identity spanning typography, colour, spatial themes and role-specific merchandise.',
  headline: 'A world built for 48 hours.',
  lede: 'An identity system for IC Hack 26, extending a fantasy theme across the live event, its spaces and the clothing worn by its community.',
  collection: 'Event Identity',
  credits: [['SKILLS', 'Visual Identity · Brand Systems · Cross-Functional Delivery']],
  detailFields: [
    ['YEAR', '2026'],
    ['ROLE', 'Brand Systems Lead / Visual Designer'],
    ['IMPACT', '800+ Hackers & 23 Corporates']
  ]
};

export const ichackStudy = {
  chapters: [
    {
      label: 'Challenge',
      title: 'One identity for a live weekend',
      intro: 'The system was designed for more than 900 attendees over a 48-hour event. Fantasy and fairytale became the shared theme. We built the identity to scale across touchpoints, connecting digital communications with event spaces and merchandise.',
      figures: [
        inkFigure('problem-dark.svg', 1067, 406, 'The event identity brief', true)
      ]
    },
    {
      label: 'Type & colour',
      title: 'A bookish character, a flexible palette',
      intro: 'Junicode and Ysabeau established the typographic pairing, with a textured wordmark adding an older character. Three core colours identify the hackspaces, while a fourth covers the wider event. Additional shades extend the palette across applications.',
      figures: [
        inkFigure('fonts-v2-dark.svg', 509, 384, 'Junicode and Ysabeau type pairing'),
        figure('colours-1.svg', 610, 260, 'Colour palette · Red and purple'),
        figure('colours-2.svg', 610, 259, 'Colour palette · Blue and green')
      ]
    },
    {
      label: 'Applied identity',
      title: 'Biomes, roles and wearable graphics',
      intro: 'The existing logo was adapted with forest, mountain and underwater imagery. I designed distinct visual treatments for participants and event staff so their roles were easy to tell apart on site. Shirt colours and graphics set the hierarchy, and the lanyards repeated each role’s colour and landscape.',
      figures: [
        {...transparentFigure('logo-1600.avif', 1600, 517, 'Logo variants and fantasy environments', true), themeInkWidth: 33.4},
        transparentFigure('tshirtgraphics-transparent.webp', 1600, 1063, 'Front and back T-shirt graphics by event role', true),
        figure('lanyards-1600.avif', 1600, 1110, 'Role-specific lanyard designs', true),
        figure('tshirts-photo-1-1600.avif', 1600, 1067, 'Printed T-shirts · Role graphics'),
        figure('tshirts-photo-2-1600.avif', 1600, 1067, 'Printed T-shirts · Logo graphics'),
        figure('tshirts-photo-3-1600.avif', 1600, 1067, 'Printed T-shirts · Folded collection')
      ]
    },
    {
      label: 'Live event',
      title: 'The identity in use',
      intro: 'I coordinated the visual rollout across the 48-hour live event, adapting to on-site logistics while keeping the identity consistent across event spaces, clothing and merchandise.',
      figures: [
        figure('group-photo-1600.avif', 1600, 1067, 'The IC Hack 26 community', true),
        figure('in-environment-1600.avif', 1600, 1067, 'Event identity in the live environment'),
        figure('cupcakes-1600.avif', 1600, 2400, 'Branded cupcakes at the event'),
        figure('tshirts-give-out-1600.avif', 1600, 2400, 'T-shirt distribution during the event')
      ]
    }
  ],
  links: []
};
