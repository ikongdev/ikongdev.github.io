import { socialLinks } from '../data/contact'
import Icon from './Icon'

export default function SocialLinks({ className }) {
  return (
    <ul className={className} aria-label="Social profiles and email">
      {socialLinks.map(({ label, icon, href }) => {
        const external = href.startsWith('https://')
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <Icon src={icon} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
