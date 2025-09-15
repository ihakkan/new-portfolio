import { Github, Linkedin, Twitter, Code, Database, Server, Terminal, BrainCircuit, Mic, Puzzle, Users, Wrench, GraduationCap, Award, Languages } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education'},
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/hakkanparbej',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/hakkanparbej',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/hakkanparbej',
    icon: Twitter,
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code,
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'ShadCN UI'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Next.js', 'Python', 'Flask', 'Genkit'],
  },
  {
    title: 'Database & APIs',
    icon: Database,
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Supabase', 'Redis', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Programming',
    icon: Puzzle,
    skills: ['Java', 'C', 'Python', 'Data Structures & Algorithms', 'Object-Oriented Programming (OOP)'],
  },
  {
    title: 'AI/ML',
    icon: BrainCircuit,
    skills: ['Gemini', 'OpenAI', 'LangChain', 'Hugging Face', 'ML Concepts (LLM)'],
  },
  {
    title: 'Development Practices',
    icon: Wrench,
    skills: ['Agile Development', 'CI/CD', 'Documentation', 'Testing', 'Scalability', 'Security'],
  },
  {
    title: 'Tools & Platforms',
    icon: Terminal,
    skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Figma', 'Vercel', 'Netlify', 'Render'],
  },
   {
    title: 'Microsoft Technologies',
    icon: Mic,
    skills: ['MS-Excel', 'MS-Word', 'MS-PowerPoint', 'Power BI', 'MS-Azure'],
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: ['Problem Solving', 'Fast Learner', 'Critical Thinking', 'Communication', 'Team Collaboration', 'Agile Mindset'],
  },
];


export const PROJECTS = [
  {
    title: 'ConfessCode',
    description: 'An anonymous confession platform exclusively for developers to share thoughts and experiences without revealing their identity.',
    tags: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Genkit'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-confess-code')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-confess-code')?.imageHint || '',
    link: '#',
  },
  {
    title: 'VerifyAI',
    description: 'A powerful tool that uses deep learning to detect deepfakes in videos and identify fake news articles.',
    tags: ['Python', 'TensorFlow', 'React', 'Flask'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-verify-ai')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-verify-ai')?.imageHint || '',
    link: '#',
  },
  {
    title: 'AluChat',
    description: 'A dual-personality AI chatbot that can switch between a sweet, helpful assistant and a witty, savage companion.',
    tags: ['GenAI', 'Next.js', 'Firebase'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-alu-chat')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-alu-chat')?.imageHint || '',
    link: '#',
  },
    {
    title: 'MemeMate',
    description: 'A unique social media and dating app designed for meme lovers to connect, share, and find their match.',
    tags: ['React Native', 'Firebase', 'Node.js'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-meme-mate')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-meme-mate')?.imageHint || '',
    link: '#',
  },
  {
    title: 'ReelXtract',
    description: 'A simple and efficient tool to download Instagram Reels videos quickly and easily.',
    tags: ['Python', 'Flask', 'HTML/CSS'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-reel-xtract')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-reel-xtract')?.imageHint || '',
    link: '#',
  },
  {
    title: 'Project Alpha',
    description: 'A cutting-edge web platform utilizing AI to deliver personalized user experiences. Built with a futuristic mindset.',
    tags: ['Next.js', 'GenAI', 'Tailwind CSS'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-1')?.imageHint || '',
    link: '#',
  },
];

export const EDUCATION = [
    {
        degree: 'B. Tech in Computer Science Engineering',
        institution: 'Greater Kolkata College of Engineering and Management',
        duration: '2022 - 2026',
        score: 'CGPA: 7.5/10'
    },
    {
        degree: 'Higher Secondary (WBCHSE)',
        institution: 'R.B.B. High (H.S.) School',
        duration: '2022',
        score: '85% (PCMB)'
    },
    {
        degree: 'Secondary (WBBSE)',
        institution: 'R.B.B. High (H.S.) School',
        duration: '2020',
        score: '80%'
    }
];

export const CERTIFICATIONS = [
    'Full-Stack (MERN) BCT Training',
    'AWS AI-ML Virtual Internship',
    'Palo Alto Cybersecurity Virtual Internship',
    'Blue Prism Intelligent Automation Virtual Internship',
    'Zscaler Zero Trust Cloud Security Virtual Internship'
];

export const LANGUAGES = [
    { name: 'English', icon: Languages },
    { name: 'Hindi', icon: Languages },
    { name: 'Bengali', icon: Languages }
];
