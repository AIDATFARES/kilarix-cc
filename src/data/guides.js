import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * The steps stay app-neutral: the Kilarix team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your Kilarix login',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent: Xtream Codes (server address, username, password) or an M3U link. Enter each value slowly, because logins are case-sensitive and a stray space after the password is the usual cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then add favourites',
  body: 'The first sign-in pulls down the channel list and the programme guide, which can take a minute or two. When it finishes, open a group, play a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'An active Kilarix plan or free trial, plus the login the team sent you on WhatsApp',
  'A stable internet connection (on a TV, a network cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details by hand instead of pasting them. Look for capital letters and for a zero typed as the letter O, and check that the server address starts with “http://” and ends with its port number. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stall or pause',
    a: 'Restart the device and the router, use a cable if you can and pause big downloads on the same network. Also make sure you are within the screens of [your plan](/pricing/). The [freezing guide](/blog/iptv-freezing-fixes/) lists every step.',
  },
  {
    q: 'The programme guide is blank',
    a: 'Guide data can show up a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or open the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gives nearly any TV with an HDMI socket a Kilarix screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, highlight Find and choose Search. You can also hold the microphone button on the remote and say the player’s name.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button turns into Open. Not sure which player to pick? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, select the player, then choose Clear cache and Force stop. Restart the stick from Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all get their players straight from Google Play. Once you are signed in, Kilarix feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and pick Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Open Settings → Apps, select the player and clear its cache and data. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store full of IPTV players. Some apps let you type your Kilarix login on the TV, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the search icon to find the player the team named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Kilarix M3U link or Xtream details. Other apps let you sign in on the TV. You can also send the code to the [Kilarix team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'Store catalogues change with the country and the model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player from there and Kilarix streams on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your Kilarix playlist. If it does not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [freezing guide](/blog/iptv-freezing-fixes/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Kilarix plays in an App Store player that you steer with the Siri Remote, a very tidy living-room setup. Guides for other devices are in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load Kilarix from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to Kilarix [on WhatsApp](/contact/). We attach it to your plan and answer with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Kilarix”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The Kilarix channel list loads while it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows up at start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Kilarix goes where you go on iPhone and iPad: the kitchen, the garden or a hotel room abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the [freezing guide](/blog/iptv-freezing-fixes/) has tips to cut usage.' },
    ],
  },
  android: {
    intro: 'Google Play offers plenty of IPTV players for Android phones and tablets, so Kilarix works wherever you have a [steady connection](/blog/iptv-freezing-fixes/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays just one channel', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch Kilarix in a native Mac App Store player or open the playlist in VLC, much like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Kilarix login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to set up IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Apps change quickly, so the [Kilarix team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many of them can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
