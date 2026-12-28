import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Kilarix – About the IPTV Team and How the Service Works';
const description =
  'Kilarix IPTV, or Kilarix TV: meet the team behind the service and see how it works, with 50,000+ channels, 200,000+ VOD titles and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you can decide with every fact in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Kilarix runs on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind Kilarix"
        lead="Kilarix is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical know-how required. Some people search for it as Kilarix IPTV or Kilarix TV, and it is the same service."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-kilarix-foam-finger.webp" alt="A grandfather and grandson cheering a match on the sofa, the kind of evening Kilarix IPTV is made for" width={2600} height={1463} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What Kilarix does</h2>
            <p>
              Kilarix sends live channels and an on-demand library to your home over the internet, in up to 4K. You put a player on a <Link href="/devices/">device you already have</Link>, type in the login we give you and the whole line-up appears, sorted by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes watch on a single screen any more. The match is on in the lounge, someone follows a series on a tablet and the news plays on a phone. Kilarix is shaped around that reality: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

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

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we operate" title="Four habits we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Kilarix is built for viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions along with packages from the rest of the world. Hunting for something particular? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A reseller panel for partners</h2>
          <p>
            Independent sellers can offer Kilarix to their own customers through the <Link href="/reseller/">reseller program</Link>, using a personal panel and credit packs, and they choose their own prices.
          </p>
          <h2>Respect for copyright</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to a person first?" text="Write to the Kilarix team on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
