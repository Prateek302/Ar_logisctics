import { ReactNode } from 'react'

export function navigate(path: string) {
  history.pushState({}, '', path)
  dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function Link({
  to,
  children,
  className = '',
  onClick,
  ...rest
}: {
  to: string
  children: ReactNode
  className?: string
  onClick?: () => void
  'aria-label'?: string
}) {
  return (
    <a
      href={to}
      className={className}
      aria-label={rest['aria-label']}
      onClick={(e) => {
        e.preventDefault()
        navigate(to)
        onClick?.()
      }}
    >
      {children}
    </a>
  )
}
