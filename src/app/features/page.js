import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Kilarix Features: 4K IPTV With EPG, VOD & 3 Screens';
const description =
  'Kilarix features: 50,000+ channels and 200,000+ VOD on the best IPTV subscription, 4K & Full HD, EPG, Xtream, M3U and MAG logins and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can really use',
    text: 'Channels sit in groups by type and country, each with its logo and the programme that is on air. Hop between sport, news and entertainment with the remote, and keep your favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/kx-network-stations.webp',
    alt: 'Kilarix player with local network stations in a list, a programme playing and the guide beside it',
    w: 1920,
    h: 956,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV has nothing',
    text: 'Films and series have sections of their own, with posters and ratings. Episodes follow the season order, and most players pick up at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and short summaries', 'Resume from where you stopped in most apps'],
    image: '/images/player/kx-4k-movie-shelf.webp',
    alt: 'Kilarix 4K movie category with rows of posters showing the year and rating',
    w: 1920,
    h: 953,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match on every evening',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many games get a channel to themselves, which makes the one you want quick to find.',
    points: ['League networks and single-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/kx-nba-channels.webp',
    alt: 'Kilarix player showing a basketball game on its own channel beside the league channel list',
    w: 1920,
    h: 952,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Kilarix"
        lead="One Kilarix subscription bundles live TV, an on-demand library, a TV guide and a choice of login types. This page explains what each of them means in everyday use, so you know exactly what is included before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every Kilarix plan includes" id="all-features-title">
            Each one comes with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Logins" title="Three ways to log in" id="login-title">
            We send the login that suits your device. The [login types article](/support/getting-started/#login-types) covers all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library together, which is why most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player understands, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or head straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
