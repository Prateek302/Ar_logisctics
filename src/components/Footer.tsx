import { Icon } from './Icon'
import { Link } from './Link'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta wrap">
        <div>
          <span className="eyebrow light">LET&apos;S MOVE FORWARD</span>
          <h2>A smarter route starts with a conversation.</h2>
        </div>
        <Link to="/quote" className="btn btn-white">
          Plan your shipment <Icon name="arrow" />
        </Link>
      </div>
      <div className="footer-grid wrap">
        <div className="footer-brand">
          <Logo light />
          <p>
            Responsive surface and air logistics, supported by a growing operating network across
            Punjab.
          </p>
          <div className="availability">
            <span></span> Enquiries currently open
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/clients">Our clients</Link>
          <Link to="/fleet">Our fleet</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Solutions</h4>
          <Link to="/services">Transportation</Link>
          <Link to="/services">Warehousing</Link>
          <Link to="/services">Last-mile delivery</Link>
          <Link to="/track">Track shipment</Link>
        </div>
        <div>
          <h4>Enquiries</h4>
          <p>Contact details available on request.</p>
          <Link to="/contact" className="text-link">
            Send an enquiry <Icon name="arrow" size={15} />
          </Link>
          <Link to="/portal" className="text-link">
            Customer portal <Icon name="arrow" size={15} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} AR Logistics. All rights reserved.</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  )
}
