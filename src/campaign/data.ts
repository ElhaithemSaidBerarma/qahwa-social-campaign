export type Pillar = 'Teaser' | 'Product' | 'Ritual' | 'Craft' | 'Community'
export type Format = 'post' | 'story'

export interface Asset {
  id: string
  format: Format
  title: string
  pillar: Pillar
  /** ISO local date-time the asset is scheduled for. */
  when: string
  caption: string
  hashtags: string[]
  alt: string
}

const CORE_TAGS = ['#QahwaAndCo', '#SlowWinter', '#CaféAlger', '#AlgerCentre']

export const CAMPAIGN = {
  name: 'Slow Winter',
  nameFr: 'L’hiver, lentement',
  nameAr: 'شتاء على مهل',
  window: '3 – 17 January 2027',
  handle: 'qahwa.andco',
}

export const POSTS: Asset[] = [
  {
    id: 'p1',
    format: 'post',
    title: 'Teaser — rain',
    pillar: 'Teaser',
    when: '2027-01-03T18:30',
    caption:
      'Il pleut sur Alger. On a prévu quelque chose de chaud. ☔\n\nRain over Algiers — we’ve got something warm on the way.\nالمطر على الجزائر… وعندنا شيء دافئ.',
    hashtags: [...CORE_TAGS, '#Alger', '#PluieAlger'],
    alt: 'Dark espresso background with falling rain lines and the words “Il pleut sur Alger. On a prévu quelque chose de chaud.” above a small steaming cup.',
  },
  {
    id: 'p2',
    format: 'post',
    title: 'Teaser — Thursday',
    pillar: 'Teaser',
    when: '2027-01-05T18:30',
    caption:
      'Jeudi. Le menu d’hiver arrive au comptoir — prenez votre temps, il reste tout l’hiver.\n\nThursday. The winter menu lands on the bar. No rush: it stays all season.\nالخميس. قائمة الشتاء تصل.',
    hashtags: [...CORE_TAGS, '#MenuDHiver'],
    alt: 'Clay-coloured post with a huge word “Jeudi.” and a faint horseshoe arch in the background.',
  },
  {
    id: 'p3',
    format: 'post',
    title: 'Launch — the winter menu',
    pillar: 'Product',
    when: '2027-01-07T08:00',
    caption:
      'Le menu d’hiver est là. Six nouveautés, servies sans se presser :\nTamina latte · Chocolat chaud au ras el hanout · Djezva à la cannelle · Thé menthe & fleur d’oranger · Kalb el louz tiède · Gâteau figues & noix.\n\nThe winter menu is here — six new things, served slowly. Saha!',
    hashtags: [...CORE_TAGS, '#MenuDHiver', '#SpecialtyCoffee', '#DzCoffee'],
    alt: 'Cream menu card framed by an arch listing six winter items with prices in dinars.',
  },
  {
    id: 'p4',
    format: 'post',
    title: 'Hero — Tamina latte',
    pillar: 'Product',
    when: '2027-01-08T11:00',
    caption:
      'Tamina latte. La semoule torréfiée de nos grands-mères, du miel, une pointe de beurre noisette — et notre espresso.\n\nRoasted semolina, honey and brown butter meet our espresso. Tastes like a Friday morning at home. 520 DA.',
    hashtags: [...CORE_TAGS, '#Tamina', '#LatteArt', '#DzFood'],
    alt: 'Teal post showing a tall layered latte topped with golden semolina crumble and a honey drip, labelled Tamina latte, 520 DA.',
  },
  {
    id: 'p5',
    format: 'post',
    title: 'Product — spiced chocolate',
    pillar: 'Product',
    when: '2027-01-09T17:00',
    caption:
      'Chocolat chaud au ras el hanout : cacao 70 %, cannelle, badiane, une touche de poivre. Pour les après-midi gris.\n\nSpiced hot chocolate for grey afternoons. 480 DA.',
    hashtags: [...CORE_TAGS, '#HotChocolate', '#RasElHanout'],
    alt: 'Espresso-dark post with a cream mug of hot chocolate surrounded by a cinnamon stick and star anise.',
  },
  {
    id: 'p6',
    format: 'post',
    title: 'Product — warm pastry',
    pillar: 'Product',
    when: '2027-01-11T10:00',
    caption:
      'Kalb el louz servi tiède, gâteau figues & noix. À partager… ou pas.\n\nWarm kalb el louz and a fig & walnut cake. For sharing, in theory.',
    hashtags: [...CORE_TAGS, '#KalbElLouz', '#PâtisserieAlgérienne'],
    alt: 'Sand-coloured post with a plate of diamond-cut kalb el louz and a slice of fig cake.',
  },
  {
    id: 'p7',
    format: 'post',
    title: 'Ritual — quote',
    pillar: 'Ritual',
    when: '2027-01-13T19:00',
    caption: 'Prenez votre temps. L’hiver est long.\nTake your time. Winter is long.\nخذ وقتك، الشتاء طويل.',
    hashtags: [...CORE_TAGS, '#SlowCoffee'],
    alt: 'Clay post with a large quotation in serif type: Prenez votre temps. L’hiver est long. Arabic translation below.',
  },
  {
    id: 'p8',
    format: 'post',
    title: 'Craft — Tamina in 3 steps',
    pillar: 'Craft',
    when: '2027-01-15T11:00',
    caption:
      'Comment on fait la tamina, en trois gestes : on torréfie la semoule, on la lie au miel et au beurre, on la pose sur le latte. C’est tout. C’est long.\n\nHow we make tamina, in three steps.',
    hashtags: [...CORE_TAGS, '#BehindTheBar', '#Tamina'],
    alt: 'Cream post explaining three numbered steps to make tamina: roast the semolina, bind with honey and butter, crown the latte.',
  },
  {
    id: 'p9',
    format: 'post',
    title: 'Community — come in',
    pillar: 'Community',
    when: '2027-01-17T18:30',
    caption:
      'Entrez, il fait chaud. 14 rue Didouche Mourad, du samedi au jeudi 7h30–22h, le vendredi dès 14h. Votre carte de fidélité a un tampon d’hiver.\n\nCome in, it’s warm. Bring a friend — your loyalty card has a winter stamp.',
    hashtags: [...CORE_TAGS, '#DidoucheMourad', '#Alger'],
    alt: 'Espresso post with a glowing arched doorway and the words “Entrez, il fait chaud.” plus address and opening hours.',
  },
]

export const STORIES: Asset[] = [
  {
    id: 's1',
    format: 'story',
    title: 'Story — launch poll',
    pillar: 'Community',
    when: '2027-01-07T08:15',
    caption: 'Launch-day story with a poll sticker: Tamina latte or spiced chocolate?',
    hashtags: [],
    alt: 'Vertical story announcing the winter menu with a poll: Tamina latte versus spiced chocolate.',
  },
  {
    id: 's2',
    format: 'story',
    title: 'Story — Tamina latte',
    pillar: 'Product',
    when: '2027-01-09T17:15',
    caption: 'Product story with a link sticker to the digital menu.',
    hashtags: [],
    alt: 'Vertical teal story showing the Tamina latte with price and a “Voir la carte” link sticker.',
  },
  {
    id: 's3',
    format: 'story',
    title: 'Story — find us',
    pillar: 'Community',
    when: '2027-01-17T18:45',
    caption: 'Location story with a stylised map of Alger Centre and a reply prompt.',
    hashtags: [],
    alt: 'Vertical cream story with a stylised street map, a star on Rue Didouche Mourad, opening hours and “Répondez Saha”.',
  },
]

export const ALL_ASSETS = [...POSTS, ...STORIES]

export const BRIEF = {
  goal: 'Launch the six-item winter menu and lift weekday afternoon visits (14:00–18:00) by 15% across January, when rain usually empties the terrace.',
  insight: 'In Algiers, rain is a reason to stay in. We make it a reason to come in: warm, slow and a little nostalgic — tamina tastes like a grandmother’s kitchen.',
  kpis: [
    ['+15%', 'weekday afternoon covers vs. December'],
    ['1,200', 'saves across the 9 posts'],
    ['300', 'votes on the launch-day story poll'],
    ['40', 'customer posts tagging @qahwa.andco'],
  ],
  audiences: [
    {
      name: 'Amina, 29',
      role: 'Architect, works in Alger Centre',
      needs: 'A quiet table for an hour after work; good coffee she can talk about; somewhere she’s proud to bring clients.',
      channel: 'Instagram feed in the evening, saves posts for later',
    },
    {
      name: 'Yacine, 21',
      role: 'Design student at the École des Beaux-Arts',
      needs: 'Affordable treats, a place to sketch on rainy days, content worth sharing in his own stories.',
      channel: 'Stories, polls, reposts friends’ tags',
    },
  ],
  pillars: [
    ['Teaser', 'Build anticipation with the rain and one date. No product yet.'],
    ['Product', 'One hero per post: name, what’s in it, price. Plain words.'],
    ['Ritual', 'The slow moment — typographic posts that sound like the bar.'],
    ['Craft', 'Show the hands behind the menu: tamina, step by step.'],
    ['Community', 'Invite people in: polls, the loyalty stamp, the address.'],
  ],
  voice: 'French first, then English and Arabic. Warm, unhurried, never “limited time”. One emoji at most per caption.',
}
