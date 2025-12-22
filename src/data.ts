export type Project = {
  id: number
  title: string
  desc: string
  tags: string[]
  live: string
  repo: string
  screenshots?: string[]
}

export const site = {
  name: 'GOWTHAM R',
  title: 'Student | Developer',
  email: 'ravigowtham500@gmail.com',
  resume: '/resume.pdf',
  avatar: '/Profile.jpg',
  socials: {
    github: 'https://github.com/Gowtham-RM',
    linkedin: 'https://www.linkedin.com/in/ravi-gowtham-198096324/',
    twitter: 'https://twitter.com/yourusername',
    leetcode: 'https://leetcode.com/u/gowthamrm/'
  }
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'EV Chanrging Station Locator',
    desc: 'Developed a web-based platform that enables EV users to locate nearby charging stations, view station details (charger type, cost, availability), and get live navigation directions from their current locatio.',
    tags: ['HTML', 'CSS', 'PHP', 'Node', 'PostgreSQL'],
    live: 'https://evlocator-1.onrender.com',
    repo: 'https://github.com/Gowtham-RM/EVLocator',
    screenshots: [
      '/screenshots/p1-s1.png',
      '/screenshots/p1-s2.png',
      '/screenshots/p1-s3.png'
    ]
  },
  {
    id: 2,
    title: 'Pet Adoption & Marketplace Platform(Tailmate)',
    desc: 'Built a full-stack platform where users can buy or adopt pets, chat in real time with owners, and send sale or adoption requests.Implemented features for detailed listings for pet owners, including location maps and navigation.',
    tags: ['React', 'Node', 'Express', 'MongoDB', 'CSS'],
    live: 'https://tailmateyours.vercel.app/',
    repo: 'https://github.com/Gowtham-RM/Tailmate',
    screenshots: [
      '/screenshots/p2-s1.png',
      '/screenshots/p2-s2.png',
      '/screenshots/p2-s3.png',
      '/screenshots/p2-s4.png',
      '/screenshots/p2-s5.png',
      '/screenshots/p2-s6.png'
    ]
  }
]

export type SkillCategory = {
  name: string
  icon: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming',
    icon: '💻',
    skills: ['Java', 'C', 'Python', 'Data Structures', 'Algorithms']
  },
  {
    name: 'Frontend',
    icon: '🎨',
    skills: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript']
  },
  {
    name: 'Backend',
    icon: '⚙️',
    skills: ['Node.js', 'Express', 'PHP', 'REST APIs']
  },
  {
    name: 'Database',
    icon: '🗄️',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL']
  },
  {
    name: 'UI/UX Design',
    icon: '✨',
    skills: ['Figma', 'Logo Design', '3D Design', 'Prototyping']
  },
  {
    name: 'Tools',
    icon: '🛠️',
    skills: ['VS Code', 'Git', 'GitHub', 'Adobe Illustrator', 'Adobe Photoshop', 'Blender']
  }
]

// Keep flat array for backward compatibility
export const skills = skillCategories.flatMap(cat => cat.skills)

