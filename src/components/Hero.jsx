import portrait from '../assets/portrait/jericho.webp'
import mobilePortrait from '../assets/portrait/jericho-mobile.webp'
import download from '../assets/icons/download.svg'
import pin from '../assets/icons/location-dot.svg'
import Icon from './Icon'
import SocialLinks from './SocialLinks'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="artwork" aria-hidden="true">
        <span className="backdrop">PORTFOLIO</span>
        <picture className="portrait">
          <source media="(max-width: 899px)" srcSet={mobilePortrait} />
          <img src={portrait} alt="" fetchPriority="high" />
        </picture>
      </div>

      <div className="intro">
        <p className="greeting">Hello, I’m</p>
        <h1 id="name">
          Jericho C.<br />Rebadajo
        </h1>
        <p className="role">IT STUDENT</p>
        <p className="bio">
          I’m Jericho, an IT student exploring the intersection of code, creativity, and design.
        </p>
        <div className="actions">
          <a href="#projects">View Projects</a>
          <a href={`${import.meta.env.BASE_URL}Jericho_Rebadajo_CV.pdf`} download>
            <Icon src={download} />
            Download CV
          </a>
        </div>
        <p className="location">
          <Icon src={pin} />
          ANTIPOLO, RIZAL
        </p>
      </div>

      <div className="details">
        <p className="year"><span>4TH</span> YEAR BSIT</p>
        <SocialLinks className="socials" />
      </div>
    </section>
  )
}
