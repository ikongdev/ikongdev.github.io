import Skills from './Skills'
import TechnologyIcon from './TechnologyIcon'
import '../styles/about.css'

export default function About() {
  return (
    <div className="about-layout">
      <section id="about" className="about" aria-labelledby="about-title" tabIndex={-1}>
        <h2 id="about-title">About Me</h2>
        <p className="about-intro">
          I’m Jericho C. Rebadajo, a fourth-year IT student at PUP Manila. I enjoy building
          applications and designing interfaces, from sketching a screen in Figma to
          figuring out how it works in code.
        </p>
        <div className="education">
          <h3>Education</h3>
          <p className="degree">BS Information Technology</p>
          <p className="university">
            Polytechnic University of the Philippines<br />
            {'Manila  ·  4th Year'}
          </p>
        </div>
      </section>

      <Skills />

      <section className="learning" aria-labelledby="learning-title">
        <h2 id="learning-title">Currently Learning</h2>
        <p className="learning-topic">
          React.js
          <TechnologyIcon name="react-learning" />
        </p>
        <h3>Off the Clock</h3>
        <p className="hobby">I turn short stories into animated videos with AI.</p>
      </section>
    </div>
  )
}
