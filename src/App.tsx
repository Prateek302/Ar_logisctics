import { ReactNode, useEffect, useState } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { About } from '@/pages/About'
import { Clients } from '@/pages/Clients'
import { Contact } from '@/pages/Contact'
import { Fleet } from '@/pages/Fleet'
import { Home } from '@/pages/Home'
import { Portal } from '@/pages/Portal'
import { Quote } from '@/pages/Quote'
import { Services } from '@/pages/Services'
import { Track } from '@/pages/Track'

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/+$/, '') || '/')

  useEffect(() => {
    const handler = () => setPath(window.location.pathname.replace(/\/+$/, '') || '/')
    addEventListener('popstate', handler)
    return () => removeEventListener('popstate', handler)
  }, [])

  const pages: Record<string, ReactNode> = {
    '/': <Home />,
    '/about': <About />,
    '/services': <Services />,
    '/fleet': <Fleet />,
    '/track': <Track />,
    '/clients': <Clients />,
    '/contact': <Contact />,
    '/quote': <Quote />,
  }

  if (path === '/portal') {
    return <Portal />
  }

  return (
    <>
      <Header path={path} />
      <main>{pages[path] || <Home />}</main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
