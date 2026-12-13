import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { PageHero } from '@/components/PageHero'
import { SectionHead } from '@/components/SectionHead'
import { vehicles } from '@/data/siteData'

export function Fleet() {
  return (
    <>
      <PageHero
        kicker="OUR FLEET"
        title="The right vehicle changes everything."
        body="A flexible vehicle range to match cargo size, route conditions and delivery priorities."
        image="/assets/fleet.png"
      />

      <section className="section wrap fleet-intro">
        <SectionHead
          kicker="VEHICLE RANGE"
          title="Capacity that fits the assignment."
          body="Vehicle selection is confirmed against cargo dimensions, weight, handling needs and route availability."
        />
        <div className="fleet-note">
          <Icon name="shield" />
          <p>
            <strong>Vehicle suitability matters.</strong> Share complete load details for an
            informed recommendation.
          </p>
        </div>
      </section>

      <section className="wrap vehicle-grid">
        {vehicles.map((v, i) => (
          <article className={`vehicle-card ${i === 4 ? 'featured' : ''}`} key={v[0]}>
            <div className="vehicle-visual">
              <img src="/assets/fleet.png" alt={`${v[0]} commercial cargo vehicle`} />
              <span>{v[3]}</span>
            </div>
            <div className="vehicle-copy">
              <div>
                <span>0{i + 1}</span>
                <h3>{v[0]}</h3>
              </div>
              <h4>{v[1]}</h4>
              <p>{v[2]}</p>
              <Link to="/quote" className="text-link dark">
                Enquire for this vehicle <Icon name="arrow" size={16} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="section wrap selection-strip">
        <div>
          <Icon name="box" size={32} />
          <span>
            <strong>Not sure which size?</strong>Tell us what you’re moving and we’ll help identify
            a suitable vehicle.
          </span>
        </div>
        <Link to="/quote" className="btn btn-primary">
          Get vehicle guidance <Icon name="arrow" />
        </Link>
      </section>
    </>
  )
}
