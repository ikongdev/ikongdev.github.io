import { useId } from 'react'
import globe from '../assets/icons/globe.svg'
import githubIcon from '../assets/icons/github.svg'
import Icon from './Icon'

export default function ProjectCard({ project }) {
  const { name, category, description, technologies, role, preview, demo, github } = project
  const titleId = useId()

  return (
    <article className="project-card" aria-labelledby={titleId}>
      <div className="project-preview">
        <img
          src={preview.large}
          width={preview.width}
          height={preview.height}
          srcSet={`${preview.small} 560w, ${preview.large} ${preview.width}w`}
          sizes="(max-width: 899px) 90.26vw, (max-width: 1680px) 45.56vw, 766px"
          alt={`${name} homepage`}
          loading="lazy"
        />
      </div>
      <h3 id={titleId}>{name}</h3>
      <p className="project-category">{category}</p>
      <p className="project-description">{description}</p>
      <ul className="project-tech" aria-label="Technologies">
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <p className="project-role">{role}</p>
      <div className="project-links">
        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${name} live demo (opens in a new tab)`}>
          <Icon src={globe} /> Live Demo
        </a>
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${name} GitHub repository (opens in a new tab)`}>
          <Icon src={githubIcon} /> GitHub
        </a>
      </div>
    </article>
  )
}
