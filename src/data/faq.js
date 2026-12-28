export const faqCategories = [
  {
    id: 'basics',
    title: 'About Kilarix',
    items: [
      { q: 'What exactly is Kilarix?', a: 'Kilarix is an IPTV subscription. Television arrives through your internet connection instead of a dish or a cable box, and it plays in a player app on a Smart TV, a streaming stick, a phone or a computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [setup guide](/installation/).' },
      { q: 'Is the name Kilarix, Kilarix IPTV or Kilarix TV?', a: 'The service is called Kilarix. Plenty of people search for it as Kilarix IPTV or Kilarix TV, and all three lead to this website and to the same service.' },
      { q: 'What do I get with every plan?', a: 'Every plan carries the whole line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG programme guide. Plans differ only in length and in how many screens can play together. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. You need a home internet line, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and line before paying.' },
      { q: 'Where is Kilarix meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the channel list is drawn from all over the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price of each plan and what it works out at per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is playing right now. You may install the app on as many devices as you want, while your plan decides how many of them can stream together.' },
      { q: 'Is a 2-screen plan cheaper than two 1-screen plans?', a: 'Yes. A 2-screen plan costs 10% less than buying two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message us](/contact/) with your current plan and the team explains how to add a screen or extend the term.' },
      { q: 'Does my plan renew on its own?', a: 'No. We hold no card details on this website, so nothing renews automatically. You decide when to continue, and you do it through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices run Kilarix?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, the team names a player that works well on your model right now. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Can I watch away from home?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address inside the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'It is not. You install a player, type in the login and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live if you prefer.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is part of the service and appears in apps that support it, showing what is on now and next. The [EPG help article](/support/getting-started/#epg-guide) explains how it loads.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside WhatsApp. This website never takes a payment itself.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast does my internet need to be?', a: 'Plan on roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable is steadier than Wi-Fi. The [freezing guide](/blog/iptv-freezing-fixes/) goes through the checks in order.' },
      { q: 'One channel will not play. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more fixes.' },
      { q: 'When can I reach someone?', a: 'Any time of day. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You give no card details and pay nothing. Your test access arrives on WhatsApp.' },
  { q: 'What should I check during the test?', a: 'Open live channels, look at the guide and judge the picture on your own device and line. Put the channels you care about in the form, and the [plan-buying guide](/blog/pick-an-iptv-plan/) has more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked what you saw, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit cost me?', a: 'One credit covers one month of service on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the price for my clients?', a: 'You do. Charge what your market will pay, and use the [profit calculator](/reseller/#calculator) for a quick estimate of your margin.' },
  { q: 'How do I receive my panel?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are opened and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first point of contact. Kilarix supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [setup guides](/installation/).' },
];
