import { useState } from 'react'
import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { PageHero } from '@/components/PageHero'
import { SectionHead } from '@/components/SectionHead'
import { StaticForm } from '@/components/StaticForm'

const contactFaqs: [string, string][] = [
  [
    'What details help you quote?',
    'Pickup and delivery locations, cargo type, approximate weight and dimensions, desired timing and vehicle preference.',
  ],
  [
    'Can I enquire about regular routes?',
    'Yes. Share the expected frequency, lane and approximate load profile for a tailored conversation.',
  ],
  [
    'Does this form submit information?',
    'No. This is a static demonstration and no details are stored or transmitted.',
  ],
]

export function Contact() {
  const [faq, setFaq] = useState(0)

  return (
    <>
      <PageHero
        kicker="CONTACT US"
        title="Let’s plan the next movement."
        body="Tell us what you need to move, where it is going and what matters most."
      />

      <section className="section wrap contact-layout">
        <div className="contact-aside">
          <SectionHead
            kicker="START A CONVERSATION"
            title="Business enquiries, handled thoughtfully."
            body="Company contact details have not been published in this demonstration. Use the enquiry form to preview the intended experience."
          />
          <div className="contact-item">
            <span>
              <Icon name="mail" />
            </span>
            <div>
              <strong>Email</strong>
              <p>Available on request</p>
            </div>
          </div>
          <div className="contact-item">
            <span>
              <Icon name="phone" />
            </span>
            <div>
              <strong>Phone</strong>
              <p>Available on request</p>
            </div>
          </div>
          <div className="contact-item">
            <span>
              <Icon name="clock" />
            </span>
            <div>
              <strong>Business hours</strong>
              <p>Confirmed during enquiry</p>
            </div>
          </div>
        </div>
        <div className="form-card">
          <h3>Send an enquiry</h3>
          <p>Fields marked * are required.</p>
          <StaticForm />
        </div>
      </section>

      <section className="map-section wrap">
        <div className="map-placeholder">
          
<div className="map-grid">
  <iframe
    src="https://maps.google.com/maps?q=MR67%2BJ2C%2C+Bhabat%2C+Punjab&output=embed"
    width="100%"
    height="350"
    style={{ border: 0, display: "block" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="AR Logistics - 129 Batra Warehouse Road"
  />
</div>

<a
  href="https://maps.app.goo.gl/Nt8icUTVZysPZosj8?g_st=ac"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "12px",
    color: "inherit",
    textDecoration: "none",
    fontWeight: 600
  }}
>
  View exact location on Google Maps →
</a>
          
          <span>
            <Icon name="location" size={34} />
          </span>
          <div>
            <strong>Office location</strong>
            <p>Location details available on request</p>
          </div>
        </div>
        <div>
          <span className="eyebrow">VISIT &amp; CONNECT</span>
          <h2>Let’s meet where business moves.</h2>
          <p>
            Office and operational location information can be shared directly during your enquiry.
          </p>
          <Link to="/quote" className="text-link dark">
            Request freight pricing <Icon name="arrow" />
          </Link>
        </div>
      </section>

      <section className="section wrap compact-faq">
        <SectionHead kicker="ENQUIRY FAQS" title="Before you get in touch." />
        <div>
          {contactFaqs.map(([q, a], i) => (
            <article key={q}>
              <button onClick={() => setFaq(faq === i ? -1 : i)}>
                <strong>{q}</strong>
                <b>{faq === i ? '−' : '+'}</b>
              </button>
              {faq === i && <p>{a}</p>}
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
