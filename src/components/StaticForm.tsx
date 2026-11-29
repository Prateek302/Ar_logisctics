import { useState } from 'react'
import { services, vehicles } from '@/data/siteData'
import { Icon } from './Icon'

function FormFields({ quote = false }: { quote?: boolean }) {
  return (
    <>
      <label>
        <span>Name *</span>
        <input required placeholder="Your full name" />
      </label>
      {quote && (
        <label>
          <span>Company</span>
          <input placeholder="Company name" />
        </label>
      )}
      <label>
        <span>Phone *</span>
        <input required placeholder="Mobile number" />
      </label>
      <label>
        <span>Email *</span>
        <input required type="email" placeholder="Work email" />
      </label>
      {quote && (
        <>
          <label>
            <span>Pickup location *</span>
            <input required placeholder="City or postcode" />
          </label>
          <label>
            <span>Delivery location *</span>
            <input required placeholder="City or postcode" />
          </label>
          <label>
            <span>Service type</span>
            <select defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Vehicle requirement</span>
            <select defaultValue="">
              <option value="" disabled>
                Select a vehicle
              </option>
              {vehicles.map((v) => (
                <option key={v[0]}>{v[0]}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            <span>Shipment details *</span>
            <input required placeholder="Cargo type, weight, dimensions, quantity" />
          </label>
        </>
      )}
      <label className="wide">
        <span>{quote ? 'Additional message' : 'How can we help?'}</span>
        <textarea placeholder="Share the details of your enquiry" rows={5} />
      </label>
    </>
  )
}

export function StaticForm({ quote = false }: { quote?: boolean }) {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="form-success">
        <span>
          <Icon name="check" size={28} />
        </span>
        <h3>Enquiry preview complete</h3>
        <p>This is a static website demonstration. No information was submitted.</p>
        <button className="btn btn-primary" onClick={() => setSent(false)}>
          Start again
        </button>
      </div>
    )
  }

  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <FormFields quote={quote} />
      <div className="form-submit wide">
        <p>
          <Icon name="shield" size={16} /> Demo form · details are not stored or sent.
        </p>
        <button className="btn btn-primary">
          {quote ? 'Request quote' : 'Send enquiry'} <Icon name="arrow" />
        </button>
      </div>
    </form>
  )
}
