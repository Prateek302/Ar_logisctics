import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { StaticForm } from '@/components/StaticForm'

export function Quote() {
  return (
    <>
      <PageHero
        kicker="FREIGHT ENQUIRY"
        title="Tell us what needs to move."
        body="Share your shipment details for a tailored transport conversation."
      />
      <section className="section quote-layout wrap">
        <aside>
          <span className="eyebrow">GET A QUOTE</span>
          <h2>Useful details lead to a better plan.</h2>
          <p>
            Provide as much information as you can. Vehicle choice and availability are confirmed
            after review.
          </p>
          <div className="quote-steps">
            {[
              ['01', 'Describe the cargo'],
              ['02', 'Share the route'],
              ['03', 'Choose your timing'],
              ['04', 'Review the approach'],
            ].map(([n, t]) => (
              <div key={n}>
                <span>{n}</span>
                <strong>{t}</strong>
              </div>
            ))}
          </div>
          <div className="privacy-note">
            <Icon name="shield" />
            <p>
              This is a static demonstration. The form does not transmit or store personal
              information.
            </p>
          </div>
        </aside>
        <div className="form-card quote-form">
          <h3>Freight enquiry</h3>
          <p>Fields marked * are required.</p>
          <StaticForm quote />
        </div>
      </section>
    </>
  )
}
