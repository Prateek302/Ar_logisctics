import { Icon } from './Icon'
import { Link } from './Link'

export function WhatsAppButton() {
  return (
    <Link to="/contact" className="whatsapp" aria-label="Chat with AR Logistics">
      <Icon name="whatsapp" size={26} />
      <span>Chat with us</span>
    </Link>
  )
}
