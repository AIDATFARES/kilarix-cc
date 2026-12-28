import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Kilarix Free Trial: Test 4K IPTV Before You Pay';
const description =
  'Kilarix free trial: try 50,000+ channels and 200,000+ VOD titles in 4K on your own TV, with the best IPTV subscription picture, before you pay. No card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer a few quick questions', text: 'Your device, your player app and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it in WhatsApp', text: 'The form opens WhatsApp with your answers already typed. All that is left is pressing send.' },
  { icon: 'play', title: 'Watch, then decide', text: 'We reply with trial access. Judge for yourself how the picture holds up on your TV and your connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try Kilarix free before you subscribe"
        lead="The only test that counts happens in your own living room, with your TV, your broadband and the channels you really watch. Kilarix offers a free trial on request, with no card and no commitment. Pick a [plan](/pricing/) afterwards only if you like what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial runs">
            <h2 className="heading-style trial-aside__title">The trial in three steps</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> To get the most out of the test, skim the <Link href="/blog/pick-an-iptv-plan/">plan guide</Link> and the <Link href="/installation/">setup guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Good to know</span>
            <h2 id="tfaq-title">Questions about the trial</h2>
            <p>Something else? <Link href="/contact/">Write to the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
