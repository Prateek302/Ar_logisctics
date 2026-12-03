/* import { Icon } from './Icon'
import { Link } from './Link'

export function WhatsAppButton() {
  return (
    <Link to="/contact" className="whatsapp" aria-label="Chat with AR Logistics">
      <Icon name="whatsapp" size={26} />
      <span>Chat with us</span>
    </Link>
  )
}
*/
import { Icon } from './Icon'

export function WhatsAppButton() {
  const phoneNumber = '918872284340'
  const message = encodeURIComponent(
    'Hi AR Logistics Solutions, I would like to enquire about your logistics and transportation services. Please share more details.'
  )

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp"
      aria-label="Chat with AR Logistics on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" size={26} />
      <span>Chat with us</span>
    </a>
  )
}
