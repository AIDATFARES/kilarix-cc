/** Marketing content blocks. Every claim in this file must stay accurate for Kilarix. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, cup nights in Europe and international breaks, with kick-off times listed in the guide ahead of each match.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'League networks and single-game channels side by side, so one fixture is easy to find on a night with a dozen games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events collect in their own groups and appear when they go on air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Fresh releases, old favourites and genre shelves inside a library of 200,000+ titles, each with a poster and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series by season', text: 'Choose a show, pick a season and press play. Start at episode one or carry on from where you stopped yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf just for 4K', text: 'Ultra HD titles and channels sit together, and Full HD versions are never far away for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News, round the clock', text: 'National and international news channels that run all day, from the early bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks, local stations', text: 'Major networks with their regional stations, sorted by city and showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cooking, nature, reality and music channels for the evenings when no big match is scheduled.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programmes live in their own group, and most player apps let you hide the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night for everyone', text: 'Animated features and family films in the on-demand library, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to see it work first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/#login-types) arrives in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Open the [setup guide for your device](/installation/), type in the login and the channel list loads. If anything looks odd, the team is online.', href: '/installation/', cta: 'Read the setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img): app title bar cropped, upscaled to
 * 1920px wide and served without re-compression. Captions describe only what
 * is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'kx-4k-movie-shelf': [1920, 953], 'kx-uk-football-list': [1920, 951], 'kx-nfl-replay': [1920, 959],
  'kx-nba-channels': [1920, 952], 'kx-network-stations': [1920, 956], 'kx-nba-package': [1920, 946],
  'kx-champions-replay': [1920, 952], 'kx-spanish-films': [1920, 920], 'kx-anime-shelf': [1920, 909],
  'kx-laliga-list': [1920, 974], 'kx-lifestyle-channel': [1920, 903], 'kx-uk-news-list': [1920, 950],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'movie-shelf', cat: 'vod', tag: '4K films', image: S('kx-4k-movie-shelf'), title: 'A 4K movie shelf in poster form', text: 'Rows of film posters with year and rating, next to a long list of other movie and series categories.' },
  { id: 'uk-football', cat: 'sport', tag: 'Football', image: S('kx-uk-football-list'), title: 'Live football beside its channel group', text: 'A match playing in the preview window while the sports group lists the other fixtures on that night.' },
  { id: 'nfl', cat: 'sport', tag: 'NFL', image: S('kx-nfl-replay'), title: 'Gridiron replay channels', text: 'A numbered list of replay channels with a game running and the score shown over the picture.' },
  { id: 'nba', cat: 'sport', tag: 'Basketball', image: S('kx-nba-channels'), title: 'One channel for each basketball game', text: 'League channels named by matchup, with the closing minutes of a game playing in the player.' },
  { id: 'stations', cat: 'live', tag: 'Networks', image: S('kx-network-stations'), title: 'Local stations of a national network', text: 'Regional stations in one group, a scene from a programme on air and the next shows in the list.' },
  { id: 'nba-package', cat: 'sport', tag: 'NBA', image: S('kx-nba-package'), title: 'A full-time screen in a basketball package', text: 'A finished game shown in the preview while the package lists the other games of the day.' },
  { id: 'champions', cat: 'sport', tag: 'Soccer', image: S('kx-champions-replay'), title: 'European club football replays', text: 'A replay channel with the match clock in the corner and the rest of the cup group listed beside it.' },
  { id: 'spanish-films', cat: 'vod', tag: 'Cinema', image: S('kx-spanish-films'), title: 'Films in Spanish and other languages', text: 'A poster grid of recent titles in another language, proof that the library is not only English.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('kx-anime-shelf'), title: 'An anime and animation shelf', text: 'Feature films and long-running series in a poster grid with year labels under each tile.' },
  { id: 'laliga', cat: 'sport', tag: 'LaLiga', image: S('kx-laliga-list'), title: 'League football with its schedule list', text: 'A Spanish league group on the left and a match in progress on the right, with a corner flag in view.' },
  { id: 'lifestyle', cat: 'live', tag: 'Lifestyle', image: S('kx-lifestyle-channel'), title: 'Food and lifestyle channels', text: 'A group of lifestyle channels with a programme guide strip underneath the live picture.' },
  { id: 'uk-news', cat: 'live', tag: 'News', image: S('kx-uk-news-list'), title: 'News channels from the UK', text: 'A news group with the current bulletin on screen and every channel listing what it is showing.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'programme guide' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles come in 4K, the rest in Full HD. What you actually see also depends on your TV and on [your internet line](/blog/iptv-freezing-fixes/).' },
  { icon: 'epg', title: 'A guide you can read', text: 'The [EPG](/support/getting-started/#epg-guide) shows what is on now and next in the apps that support it, so you stop flicking through channels.' },
  { icon: 'devices', title: 'Uses the gear you own', text: 'Add a player app to a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which one suits which app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and country, which keeps the [channel line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on every device you like. The [screens in your plan](/pricing/) is how many can play at the same moment.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and replies with a fix, not a template.' },
  { icon: 'gift', title: 'Try it before paying', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Test it first', text: 'A [free trial](/free-trial/) lets you watch Kilarix on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) lists its length, its screens and its monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5 days to report a fault', text: 'If a technical problem stops playback and support cannot solve it, the [refund policy](/refund-policy/) applies during the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
