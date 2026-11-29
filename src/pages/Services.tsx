import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { PageHero } from '@/components/PageHero'
import { SectionHead } from '@/components/SectionHead'
import { serviceFeatures, services } from '@/data/siteData'

export function Services() {
  return (
    <>
      <PageHero
        kicker="OUR SERVICES"
        title="One partner. Every critical movement."
        body="Surface and air logistics supported by experienced professionals, connected operations and technology-enabled visibility."
        image="/assets/hero-truck.png"
      />

      <section className="section wrap">
        <SectionHead
          kicker="LOGISTICS SOLUTIONS"
          title="Built around the way you operate."
          body="From time-definite surface distribution to specialised air cargo, choose a focused service or combine capabilities around your supply chain."
        />
        <div className="detailed-services">
          {services.map((s) => (
            <article key={s.title}>
              <div className="detail-icon">
                <Icon name={s.icon} size={28} />
                <span>{s.n}</span>
              </div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {serviceFeatures[s.title].map((x) => (
                    <li key={x}>
                      <Icon name="check" size={14} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/quote" className="round-link">
                <Icon name="arrow" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="service-banner">
        <div className="wrap">
          <div>
            <span className="eyebrow light">NOT SURE WHAT YOU NEED?</span>
            <h2>
              Tell us about the load.
              <br />
              We’ll help shape the movement.
            </h2>
          </div>
          <Link to="/quote" className="btn btn-white">
            Request a tailored quote <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  )
}
