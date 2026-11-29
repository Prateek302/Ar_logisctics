import { useEffect, useState } from 'react'
import { routes } from '@/data/siteData'
import { Icon } from './Icon'
import { Link } from './Link'
import { Logo } from './Logo'

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => setOpen(false), [path])

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {Object.entries(routes).map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className={path === to ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link to="/portal" className="mobile-portal" onClick={() => setOpen(false)}>
            Customer Portal
          </Link>
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn search-btn"
            aria-label="Search"
            onClick={() => setSearch(!search)}
          >
            <Icon name={search ? 'x' : 'search'} />
          </button>
          <Link to="/portal" className="portal-link">
            <Icon name="user" size={17} /> Portal
          </Link>
          <Link to="/quote" className="btn btn-primary btn-small">
            Get a Quote <Icon name="arrow" size={16} />
          </Link>
          <button
            className="icon-btn menu-btn"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </div>
      {search && (
        <div className="search-drawer">
          <div className="search-field">
            <Icon name="search" />
            <input autoFocus placeholder="Search services, fleet or tracking..." />
            <button onClick={() => setSearch(false)}>Close</button>
          </div>
        </div>
      )}
    </header>
  )
}
