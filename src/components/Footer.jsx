import arrowUp from '../assets/icons/arrow-up.svg'
import Icon from './Icon'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name" aria-hidden="true">JERICHO</p>
      <div className="footer-row">
        <p>© 2026 Jericho C. Rebadajo</p>
        <a href="#home">
          <Icon src={arrowUp} />
          Back to Top
        </a>
      </div>
    </footer>
  )
}
