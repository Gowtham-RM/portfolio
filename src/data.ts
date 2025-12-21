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
    tags: ['HTML', 'CSS', 'PHP','Node','PostgreSQL'],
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
    tags: ['React', 'Node','Express', 'MongoDB','CSS'],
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

export const skills = ['Java', 'C', 'Python', 'React', 'HTML', 'CSS', 'Node.js', 'Data Structures', 'Algorithms', 'MySQL', 'MongoDB', '3D Designing', 'logo Designing']
