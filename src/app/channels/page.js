import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Kilarix Channels: 50,000+ Live TV & 200,000+ VOD';
const description =
  'Kilarix channels: 50,000+ live channels and 200,000+ VOD movies & series in 4K and Full HD, the best IPTV subscription for sport, news, kids and world TV.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels and library"
        title="50,000+ live channels, 200,000+ VOD titles, one login"
        lead="The Kilarix line-up is organised by type and by country, so live sport, news, children’s TV and world packages are never far away. Every [plan](/pricing/) includes all of it, in 4K or Full HD, together with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="The real player interface" title="The line-up as a player app shows it" id="gallery-title">
            Every capture comes from a player app signed in to the service: live games next to the channel list, network and local stations, film shelves and the on-demand library. Click a screenshot to open it full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">See something you would watch?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or make sure your <Link href="/devices/">device</Link> is supported first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas under one Kilarix login" id="groups-title">
            Channel names and packages change over time, so instead of a list that would soon be out of date, this is how the line-up is laid out. Need one particular channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/kx-uk-news-list.webp" alt="Kilarix player showing a UK news group with the live bulletin and the channel list beside it" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture and guide" title="What shows up on your screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K and the rest in Full HD. Your line and your device set the ceiling, as the <Link href="/blog/iptv-freezing-fixes/">freezing guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide with content.</strong> Now and next for each channel in apps that support the EPG. Read <Link href="/support/getting-started/#epg-guide">how the EPG works</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask about your must-have channel"
        text="Message us before you buy, or look for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See Kilarix plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Check a channel"
      />
    </>
  );
}
