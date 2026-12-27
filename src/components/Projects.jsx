import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import '../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title" tabIndex={-1}>
      <h2 id="projects-title">Selected Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
