import trailGuard from '../assets/projects/trailguard.jpg'
import trailGuardSmall from '../assets/projects/trailguard-small.webp'
import beauteLounge from '../assets/projects/beaute-lounge.jpg'
import beauteLoungeSmall from '../assets/projects/beaute-lounge-small.webp'

export const projects = [
  {
    name: 'TrailGuard',
    category: 'Capstone Project',
    description: 'Hikers can compare their fitness and experience with trail demands. Organizers review assessments before approving a hike.',
    technologies: ['C#', 'ASP.NET Core MVC', 'Python', 'PostgreSQL'],
    role: 'Full-stack development',
    preview: { small: trailGuardSmall, large: trailGuard, width: 1500, height: 664 },
    demo: 'https://trailguard-c9a8-20261002.azurewebsites.net/',
    github: 'https://github.com/ikongdev/TrailGuard-Asp.NET-MVC',
  },
  {
    name: 'Beautè Lounge',
    category: 'Academic Project',
    description: 'Clients can check salon services and book a time slot. Stylists set their availability and manage appointments.',
    technologies: ['PHP', 'Laravel', 'Blade'],
    role: 'Full-stack development',
    preview: { small: beauteLoungeSmall, large: beauteLounge, width: 1334, height: 590 },
    demo: 'https://appointment-system-0ujc.onrender.com/',
    github: 'https://github.com/ikongdev/appointment-system',
  },
]
