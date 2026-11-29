import { FormEvent, useState } from 'react'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'

export function Track() {
  const [tracked, setTracked] = useState(true)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTracked(true)
  }

  return (
    <>
      <PageHero
        kicker="SHIPMENT VISIBILITY"
        title="Know where the journey stands."
        body="Enter your LR or tracking number to preview your shipment journey."
      />
      <section className="track-shell wrap">
        <form className="tracking-box" onSubmit={submit}>
          <label>LR / Tracking number</label>
          <div>
            <Icon name="search" />
            <input placeholder="e.g. ARL-DEMO-1024" />
            <button className="btn btn-primary">
              Track shipment <Icon name="arrow" />
            </button>
          </div>
          <p>
            <Icon name="shield" size={15} /> Demonstration tracking experience — no live shipment
            data is connected.
          </p>
        </form>
        {tracked && (
          <div className="tracking-result">
            <div className="tracking-top">
              <div>
                <span className="status-pill">In transit</span>
                <h2>ARL-DEMO-1024</h2>
                <p>Sample shipment · Static preview</p>
              </div>
              <div className="eta">
                <span>Estimated delivery</span>
                <strong>Tomorrow</strong>
                <small>By end of business day</small>
              </div>
            </div>
            <div className="route-line">
              <div>
                <span>Pickup</span>
                <strong>Origin facility</strong>
                <small>Location shared on booking</small>
              </div>
              <Icon name="truck" size={30} />
              <div>
                <span>Delivery</span>
                <strong>Destination facility</strong>
                <small>Location shared on booking</small>
              </div>
            </div>
            <div className="timeline">
              {['Booked', 'Dispatched', 'In Transit', 'Out for Delivery', 'Delivered'].map(
                (x, i) => (
                  <div className={i < 3 ? 'done' : ''} key={x}>
                    <span>{i < 3 ? <Icon name="check" size={15} /> : i + 1}</span>
                    <strong>{x}</strong>
                    <small>
                      {i < 3 ? (i === 0 ? '08:30 · Sample' : 'Updated · Sample') : 'Pending'}
                    </small>
                  </div>
                ),
              )}
            </div>
            <div className="demo-notice">
              <Icon name="clock" />
              <p>
                <strong>This is a static demonstration.</strong> Status, dates, route and shipment
                information shown above are illustrative only.
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
