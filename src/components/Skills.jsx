import TechnologyIcon from './TechnologyIcon'
import '../styles/skills.css'

const skills = [
  { category: 'Frontend', technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { category: 'Programming', technologies: ['C', 'C#', 'Java', 'Python', '.NET'] },
  { category: 'Databases', technologies: ['MySQL', 'PostgreSQL'] },
  { category: 'Design', technologies: ['Figma', 'Canva'] },
  { category: 'Tools', technologies: ['GitHub'] },
]

const icons = ['react', 'html5', 'css3', 'javascript', 'python', 'figma', 'github', 'java']

export default function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 id="skills-title">Skills &amp; Tools</h2>
      <dl className="skill-list">
        {skills.map(({ category, technologies }) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{technologies.join(', ')}</dd>
          </div>
        ))}
      </dl>
      <div className="technology-icons" aria-hidden="true">
        {icons.map((name) => <TechnologyIcon key={name} name={name} />)}
      </div>
    </section>
  )
}
