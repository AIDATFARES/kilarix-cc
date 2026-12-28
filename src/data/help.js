/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Kilarix Getting Started: Order, Logins & Your TV Guide',
    metaDescription: 'Kilarix getting started: how ordering works, Xtream, M3U and MAG logins and the EPG guide, from the best IPTV subscription with 50,000+ channels in 4K.',
    intro: 'Everything for day one, from picking a plan to the first channel on your screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only have to press send.',
          'Someone from the team answers in the chat, confirms the price and the way to pay, then switches your line on. The website itself never charges you.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'Your login comes in one of three shapes. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is normally the smoothest, because the app loads channel groups, the guide and the VOD library in one go. An M3U link is a handy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the EPG guide works',
        body: [
          'EPG stands for electronic programme guide: the grid that shows what is on now and next for each channel. It is included with Kilarix and shows in every app that can read guide data.',
          'The guide can take a few minutes to fill after your first sign-in. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Kilarix plays inside player apps made by other companies. The best one depends on your device, so the team names one that runs well on your model at the moment.',
          'Install it, then follow the [guide for your device](/installation/). The player can go on several devices, and your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the login exactly as it was sent. It is case-sensitive, and a space at the end causes an error. The first sync fetches the channel list and the guide, which may take a minute or two.',
          'When it is done, star the channels you watch most so they sit at the top of your list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels to check. It opens WhatsApp with your answers ready to send.',
          'The team replies with the trial login. It costs nothing, and you only pick a plan if you are happy. Our [plan-buying guide](/blog/pick-an-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Kilarix Troubleshooting: Freezing, Login & Guide Fixes',
    metaDescription: 'Kilarix troubleshooting: quick fixes for a freezing picture, a rejected login, a blank TV guide, one dead channel or a crashing app, with 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we hear about most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause large downloads, game updates and other streams in the house.',
          'Also check that you are within the screens of your plan, since a phone or a second TV left playing still counts. The [freezing guide](/blog/iptv-freezing-fixes/) walks through each check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Retype the details by hand. Watch for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault sits with that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and work through the [freezing steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Kilarix Billing Help: Renewals, Screens & Refunds',
    metaDescription: 'Kilarix billing help for the best IPTV subscription value: renewing, adding a screen and the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot resolve it within 5 days of purchase, you may request a refund. The conditions are set out in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Do not post it online or give it away: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
