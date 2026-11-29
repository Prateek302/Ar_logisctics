import { useState } from 'react'
import { Icon, IconName } from '@/components/Icon'
import { Link } from '@/components/Link'
import { Logo } from '@/components/Logo'

export function Portal() {
  const [logged, setLogged] = useState(false)

  return (
    <section className="portal-page">
      <div className="portal-side">
        <div className="portal-side-content">
          <Logo light />
          <span className="eyebrow light">CUSTOMER PORTAL</span>
          <h1>
            Your shipments.
            <br />
            One clear view.
          </h1>
          <p>
            A preview of the planned portal experience for shipment history, LR status and proof of
            delivery.
          </p>
          <div className="portal-features">
            {(
              [
                ['route', 'Shipment history'],
                ['clock', 'LR status updates'],
                ['download', 'Proof of delivery'],
              ] as [IconName, string][]
            ).map(([i, t]) => (
              <div key={t}>
                <span>
                  <Icon name={i} />
                </span>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="portal-main">
        <Link to="/" className="portal-close">
          <Icon name="x" /> Back to website
        </Link>
        {!logged ? (
          <div className="login-card">
            <span className="eyebrow">SECURE ACCESS</span>
            <h2>Welcome back.</h2>
            <p>Enter your customer credentials to continue.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setLogged(true)
              }}
            >
              <label>
                Email or mobile
                <input required placeholder="Enter email or mobile" />
              </label>
              <label>
                Password
                <div className="password">
                  <input required type="password" placeholder="Enter password" />
                  <Icon name="eye" />
                </div>
              </label>
              <div className="login-meta">
                <label>
                  <input type="checkbox" /> Remember me
                </label>
                <button type="button">Forgot password?</button>
              </div>
              <button className="btn btn-primary full">
                Sign in <Icon name="arrow" />
              </button>
            </form>
            <div className="demo-login">
              <Icon name="shield" />
              <p>
                <strong>Static portal demo</strong>Enter any values to preview the dashboard. No
                authentication occurs.
              </p>
            </div>
          </div>
        ) : (
          <div className="dashboard-preview">
            <div className="dashboard-head">
              <div>
                <span className="eyebrow">PORTAL PREVIEW</span>
                <h2>Good afternoon.</h2>
              </div>
              <button onClick={() => setLogged(false)}>Sign out</button>
            </div>
            <div className="dash-stats">
              <div>
                <Icon name="truck" />
                <span>
                  <strong>1</strong>Active shipment
                </span>
              </div>
              <div>
                <Icon name="clock" />
                <span>
                  <strong>2</strong>Recent deliveries
                </span>
              </div>
              <div>
                <Icon name="download" />
                <span>
                  <strong>3</strong>POD documents
                </span>
              </div>
            </div>
            <div className="shipment-table">
              <div className="table-title">
                <h3>Shipment history</h3>
                <span>Demo records</span>
              </div>
              {[
                'ARL-DEMO-1024|Origin → Destination|In Transit',
                'ARL-DEMO-0982|Origin → Destination|Delivered',
                'ARL-DEMO-0945|Origin → Destination|Delivered',
              ].map((x, i) => {
                const [a, b, c] = x.split('|')
                return (
                  <div className="table-row" key={a}>
                    <span>
                      <strong>{a}</strong>
                      <small>{b}</small>
                    </span>
                    <b className={i ? 'delivered' : ''}>{c}</b>
                    <button>
                      <Icon name={i ? 'download' : 'arrow'} size={17} />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
