import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Kilarix: Best IPTV Provider, Free 4K Trial Included';
const description =
  'Kilarix brings 50,000+ live channels and 200,000+ VOD movies & series in 4K to the USA, Canada and Europe. Best IPTV subscription, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, soft dark overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-kilarix-foam-finger.webp"
          alt="A grandfather and his grandson cheering a football match on the sofa, the kind of evening an IPTV subscription from Kilarix is made for"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The Kilarix IPTV service'}
          </p>
          <h1 id="hero-title">
            Every match, film and series you love, on one Kilarix subscription
          </h1>
          <p className="lead">
            Kilarix IPTV gives your home <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series in up to 4K, backed by 99.9% server uptime. It runs on <Link href="/devices/">the TV, stick or phone you already own</Link>, each device has a <Link href="/installation/">step-by-step guide</Link>, and a free trial lets you see it work before you pay.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare the plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
      <section className="specs" aria-label="Kilarix in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans and prices" title="Pick the Kilarix plan that fits your home" id="plans-title">
            The full [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 help](/support/) come with every plan. Choose 3, 6 or 12 months: the longer you stay, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from your order to the first channel" id="how-title">
            No installer, no dish on the wall and no box to rent. A [supported device](/devices/) and your home internet are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="What Kilarix looks like on a real screen" id="gallery-title">
            Captures from a player app signed in to the service: live football beside the channel list, basketball games, local stations, 4K movie shelves and more. It all arrives with one [Kilarix plan](/pricing/), and the [channels page](/channels/) shows how it is sorted.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Curious about a channel you follow?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check that your <Link href="/devices/">device</Link> is supported or ask the team if a channel is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Poster strip */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="200,000+ movies and series waiting for movie night" id="vod-title">
            When live TV has nothing for you, the VOD library fills the evening: new releases, box sets, animation and family films, each with a poster and a short plot summary.
          </SectionHead>
          <PosterStrip />
          <p className="posters__note">A sample of the artwork you scroll through in the VOD library. Titles change over time.</p>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and on-demand, sorted to be found quickly" id="cats-title">
            Sport, films, news, family and world TV each get their own corner, so tonight’s match or the next episode is only a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It plays on the screens you already have" id="devices-title">
            Kilarix works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Every one of them has its own walkthrough.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business with Kilarix</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from your own panel and set your own prices. One credit covers one month on one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Look at the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> to open, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the Kilarix team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before they subscribe" id="faq-title">
              Short answers to the common questions. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads before you buy" id="blog-title">
            Practical articles from the Kilarix team on choosing a plan and on fixing a freezing picture. The rest lives on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make the next match night a Kilarix night"
        text="Pick a plan today, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Kilarix plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
