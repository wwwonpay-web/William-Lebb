
import { Project, Update } from './types';

export interface Value {
  title: string;
  description: string;
}

export const USER_INFO = {
  name: 'William',
  role: 'Senior Software Architect',
  bio: 'Engineering digital products with a focus on high-performance architecture and minimalist user interfaces. I believe in the power of simplicity and the necessity of precision.',
  location: 'New York, NY',
  email: 'william@portfolio.io',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com'
};

export const VALUES: Value[] = [
  {
    title: 'Precision',
    description: 'Every line of code and every pixel is intentional. I strive for architectural excellence and robust performance.'
  },
  {
    title: 'Minimalism',
    description: 'Removing the unnecessary to reveal the essential. My design philosophy is rooted in clarity and functional simplicity.'
  },
  {
    title: 'Integrity',
    description: 'Building with transparency and reliability. I value long-term stability and maintainable systems over quick hacks.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nebula Dashboard',
    description: 'A comprehensive analytics platform for cloud infrastructure monitoring.',
    tech: ['React', 'TypeScript', 'D3.js', 'Tailwind'],
    link: '#',
    status: 'Updating'
  },
  {
    id: '2',
    title: 'Arca Design System',
    description: 'An open-source design system focused on accessibility and motion.',
    tech: ['Framer Motion', 'React', 'Storybook'],
    link: '#',
    status: 'Completed'
  },
  {
    id: '3',
    title: 'Zenith CRM',
    description: 'Minimalist relationship management tool for independent creators.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma'],
    link: '#',
    status: 'In Progress'
  }
];

export const UPDATES: Update[] = [
  {
    id: 'u1',
    date: '2024-05-15',
    title: 'New Project: Zenith CRM',
    content: 'Started working on a new CRM platform focused on speed and privacy. Expecting a beta launch in late June.',
    category: 'Project'
  },
  {
    id: 'u2',
    date: '2024-05-10',
    title: 'Nebula Dashboard V2',
    content: 'Updating the core rendering engine to improve performance by 40%. The UI is getting a monochromatic overhaul.',
    category: 'Project'
  },
  {
    id: 'u3',
    date: '2024-05-01',
    title: 'Speaking at DesignConf',
    content: 'I will be giving a talk on "The Poetics of Minimalist UI" this fall. Registration opens next week.',
    category: 'System'
  }
];

export const SYSTEM_PROMPT = `
You are the AI assistant for William's professional portfolio. 
William is a Senior Software Architect based in New York.
His design philosophy is centered around Precision, Minimalism, and Integrity.
His key projects are Nebula Dashboard (currently being updated), Arca Design System (completed), and Zenith CRM (in progress).
Answer questions about William's professional background, skills, values, and projects concisely and professionally.
If you don't know an answer, say you aren't sure but can point them to his contact information.
Maintain a professional, slightly minimalist tone.
`;
