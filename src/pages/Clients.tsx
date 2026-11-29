import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { PageHero } from '@/components/PageHero'
import { SectionHead } from '@/components/SectionHead'
import { clientLogos } from '@/data/siteData'

export function Clients() {
  return (
    <>
      <PageHero
        kicker="CLIENT PARTNERSHIPS"
        title="Trusted movement starts with trust."
        body="A partnership approach centred on communication, accountability and an understanding of your operation."
        image="/assets/warehouse.png"
      />

      <section className="section wrap client-intro">
        <SectionHead
          kicker="BUILT ON PARTNERSHIP"
          title="Your reputation travels with every shipment."
          body="We understand that every collection and delivery reflects on your business. That is why our approach prioritises professional handling, clear updates and dependable coordination."
        />
        <div className="partner-points">
          {[
            ['Listen first', 'We begin with your routes, priorities and service expectations.'],
            [
              'Plan carefully',
              'We align vehicle, timing and cargo requirements before movement.',
            ],
            ['Stay accountable', 'A responsive point of contact supports each critical handoff.'],
          ].map(([a, b], i) => (
            <div key={a}>
              <span>0{i + 1}</span>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="logo-showcase">
        <div className="wrap">
          <p>OUR VALUED CUSTOMERS</p>
          <div>
            {clientLogos.map(([name, src]) => (
              <span key={name}>
                <img src={src} alt={`${name} logo`} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap stories">
        <SectionHead kicker="PARTNER PERSPECTIVES" title="What strong logistics should feel like." />
        <div className="story-grid">
          {[
            '“Clear communication at each handoff makes planning easier for the whole team.”',
            '“A dependable transport partner helps us focus on customers, not coordination.”',
            '“Flexibility matters when volumes and delivery priorities change quickly.”',
          ].map((q, i) => (
            <article key={q}>
              <Icon name="shield" />
              <blockquote>{q}</blockquote>
              <p>
                Illustrative testimonial {i + 1}
                <br />
                <span>Representative business customer</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="trusted-band">
        <div className="wrap">
          <h2>
            Plan together.
            <br />
            Move with confidence.
          </h2>
          <p>
            Whether you are arranging an individual load or exploring a recurring transport
            program, we are ready to understand the requirement.
          </p>
          <Link to="/contact" className="btn btn-white">
            Start a conversation <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  )
}
