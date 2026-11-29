import { useState } from 'react'
import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { SectionHead } from '@/components/SectionHead'
import { services } from '@/data/siteData'

const homeFaqs: [string, string][] = [
  [
    'What shipment types can you support?',
    'We can plan transport for a wide range of commercial cargo, from smaller pickup loads to full 32 FT vehicle movements. Final suitability is confirmed during enquiry.',
  ],
  [
    'Can I request a dedicated vehicle?',
    'Yes. Dedicated vehicles can be planned for regular routes, time-sensitive movements and cargo that benefits from exclusive capacity.',
  ],
  [
    'Is live shipment tracking available?',
    'This website currently demonstrates the intended tracking experience. Please contact the team for shipment-specific status information.',
  ],
  [
    'How quickly will I receive a quote?',
    'Quote timing depends on shipment detail and route complexity. Complete pickup, delivery, cargo and vehicle information helps the team respond efficiently.',
  ],
]

export function Home() {
  const [faq, setFaq] = useState(0)

  return (
    <>
      <section className="hero">
        <img src="/assets/hero-truck.png" alt="A modern freight truck travelling at night" />
        <div className="hero-shade"></div>
        <div className="wrap hero-content">
          <div className="hero-kicker">
            <span></span> Precision in every movement
          </div>
          <h1>
            Moving businesses
            <br />
            <em>forward.</em>
          </h1>
          <p>
            Responsive road transport and coordinated logistics that keep your supply chain moving
            with clarity and confidence.
          </p>
          <div className="hero-actions">
            <Link to="/quote" className="btn btn-primary">
              Get a Quote <Icon name="arrow" />
            </Link>
            <Link to="/track" className="btn btn-glass">
              <Icon name="location" /> Track Shipment
            </Link>
          </div>
        </div>
        <div className="hero-rail">
          <span>Scroll to explore</span>
          <i></i>
        </div>
      </section>

      <section className="signal-bar">
        <div className="wrap signals">
          <div>
            <Icon name="building" />
            <span>
              <strong>8+ operating locations</strong>Network coverage across Punjab
            </span>
          </div>
          <div>
            <Icon name="fleet" />
            <span>
              <strong>25 GPS-enabled vehicles</strong>Vendor-managed transport capacity
            </span>
          </div>
          <div>
            <Icon name="route" />
            <span>
              <strong>Live GPS visibility</strong>Track and trace support
            </span>
          </div>
          <div>
            <Icon name="clock" />
            <span>
              <strong>Time-definite delivery</strong>Next-day and two-day options
            </span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="split-head">
          <SectionHead
            kicker="WHAT WE MOVE"
            title="Logistics without the guesswork."
            body="From single consignments to dedicated transport programs, every movement is planned around your cargo and commitments."
          />
          <Link to="/services" className="text-link dark">
            Explore all services <Icon name="arrow" />
          </Link>
        </div>
        <div className="service-grid">
          {services.slice(0, 4).map((s) => (
            <article className="service-card" key={s.title}>
              <span className="card-number">{s.n}</span>
              <div className="icon-tile">
                <Icon name={s.icon} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link to="/services" aria-label={`Learn about ${s.title}`}>
                <Icon name="arrow" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="dark-section">
        <div className="wrap image-copy">
          <div className="image-panel">
            <img src="/assets/warehouse.png" alt="Modern warehouse aisle" />
            <div className="image-stamp">
              <Icon name="shield" size={26} />
              <span>
                Built around
                <br />
                <strong>your priorities</strong>
              </span>
            </div>
          </div>
          <div className="dark-copy">
            <span className="eyebrow light">WHY AR LOGISTICS</span>
            <h2>
              Control at every
              <br />
              critical handoff.
            </h2>
            <p>
              Good logistics is more than movement. It is clear communication, careful coordination
              and consistent follow-through from booking to delivery.
            </p>
            <div className="check-list">
              {[
                'Reliable capacity and consistent performance',
                'Live GPS tracking for shipment visibility',
                'Next-day and two-day delivery options',
                'Dedicated representatives who know your business',
              ].map((x) => (
                <div key={x}>
                  <span>
                    <Icon name="check" size={16} />
                  </span>
                  {x}
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-outline-light">
              Discover our approach <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section industries">
        <div className="wrap">
          <SectionHead
            kicker="INDUSTRIES WE SUPPORT"
            title="Built for businesses in motion."
            body="Versatile logistics support for the products, schedules and service requirements of modern commerce."
            align="center"
          />
          <div className="industry-row">
            {['Manufacturing', 'Retail & FMCG', 'E-commerce', 'Automotive', 'Industrial goods'].map(
              (x, i) => (
                <div key={x}>
                  <span>0{i + 1}</span>
                  <strong>{x}</strong>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="wrap testimonial-layout">
          <div>
            <span className="eyebrow">CLIENT PERSPECTIVE</span>
            <blockquote>
              “The strongest logistics relationships are built on responsiveness, visibility and
              keeping every promise.”
            </blockquote>
            <p>Representative client experience · Illustrative content</p>
          </div>
          <div className="quote-mark">“</div>
        </div>
      </section>

      <section className="section wrap faq-layout">
        <SectionHead
          kicker="COMMON QUESTIONS"
          title="Clarity before your cargo moves."
          body="A few quick answers about working with AR Logistics."
        />
        <div className="accordions">
          {homeFaqs.map(([q, a], i) => (
            <div className={`accordion ${faq === i ? 'open' : ''}`} key={q}>
              <button onClick={() => setFaq(faq === i ? -1 : i)}>
                <span>{q}</span>
                <b>{faq === i ? '−' : '+'}</b>
              </button>
              {faq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
