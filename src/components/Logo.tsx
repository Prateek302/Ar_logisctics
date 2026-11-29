import { Link } from './Link'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="brand">
      <span className="logo-frame">
        <img src="/assets/ar-logo.jpg" alt="AR Logistics" />
      </span>
      <span className="brand-copy">
        <strong>AR LOGISTICS</strong>
        <small className={light ? 'light' : ''}>Logistic Solutions</small>
      </span>
    </Link>
  )
}
