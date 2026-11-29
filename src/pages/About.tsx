import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { SectionHead } from '@/components/SectionHead'
import { services } from '@/data/siteData'

export function About() {
  return (
    <>
      <PageHero
        kicker="ABOUT AR LOGISTICS"
        title="Experience that moves business forward."
        body="A professionally led logistics organisation delivering comprehensive coverage and service excellence across Punjab."
        image="/assets/warehouse.png"
      />

      <section className="section wrap about-intro">
        <div>
          <span className="eyebrow">OUR STORY</span>
          <h2>Logistics designed around real business needs.</h2>
        </div>
        <div>
          <p className="lead">
            AR Logistics is led by professionals with extensive experience and expertise in
            logistics and supply-chain solutions.
          </p>
          <p>
            We work not only as an associate, but as a consultant and partner—combining experienced
            people, process and technology to understand customer needs and deliver dependable
            service. Our network includes more than eight operating locations and 25 GPS-enabled,
            vendor-managed vehicles across Punjab.
          </p>
        </div>
      </section>

      <section className="values-section">
        <div className="wrap values-grid">
          {[
            [
              'Mission',
              'To build a customer- and people-centric culture with proactive problem solving, continuous improvement and advanced, technology-enabled service quality.',
            ],
            [
              'Vision',
              'To become the preferred single-window partner for supply-chain and logistics needs across India, contributing to customer and national growth.',
            ],
            [
              'Culture of Respect',
              'To nurture healthy relationships, take ownership, keep learning and remain responsible custodians of customers’ goods and resources.',
            ],
          ].map(([a, b], i) => (
            <article key={a}>
              <span>0{i + 1}</span>
              <h3>{a}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap capability-layout">
        <div className="capability-image">
          <img src="/assets/fleet.png" alt="Coordinated commercial vehicle fleet" />
        </div>
        <div>
          <SectionHead
            kicker="OUR CAPABILITIES"
            title="Ready for one load. Structured for the long term."
            body="Our operating approach connects transport capacity with the communication and oversight growing businesses expect."
          />
          <div className="mini-grid">
            {[
              ['8+ operating locations', 'A connected service network across Punjab.'],
              ['25 GPS-enabled vehicles', 'Vendor-managed transport capacity.'],
              ['Live shipment visibility', 'GPS tracking and proactive reporting.'],
              ['Dedicated support', 'Local representatives who know your business.'],
            ].map(([a, b]) => (
              <div key={a}>
                <Icon name="check" />
                <span>
                  <strong>{a}</strong>
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="infrastructure">
        <div className="wrap">
          <SectionHead
            kicker="TRANSPORTATION INFRASTRUCTURE"
            title="The right foundations for reliable movement."
            align="center"
          />
          <div className="infra-grid">
            {services.slice(0, 4).map((s) => (
              <div key={s.title}>
                <Icon name={s.icon} size={28} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
