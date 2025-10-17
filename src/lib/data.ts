
import { Github, Linkedin, Twitter, Mail, Code, Database, Server, Terminal, BrainCircuit, Mic, Puzzle, Users, Wrench, Languages, CodeXml, Combine, Wand, Star, Brush, Component, CircleDot, GitBranch, Cloudy, Bot, Brain, DatabaseZap, Workflow, PenTool, CheckCircle, Search, Wind, Zap, Share2 } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education'},
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  {
    name: 'Mail',
    href: 'mailto:hakkanparbej@gmail.com',
    icon: Mail,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/HakkanShah',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/hakkan',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/hakkanshah',
    icon: Twitter,
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code,
    skills: [
      { name: 'HTML5', icon: CodeXml },
      { name: 'CSS3', icon: Brush },
      { name: 'JavaScript (ES6+)', icon: Code },
      { name: 'TypeScript', icon: Code },
      { name: 'React', icon: Code },
      { name: 'Next.js', icon: Code },
      { name: 'Tailwind CSS', icon: Wind },
      { name: 'Framer Motion', icon: Zap },
      { name: 'ShadCN UI', icon: Component },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
        { name: 'Node.js', icon: Server },
        { name: 'Express.js', icon: Server },
        { name: 'Next.js', icon: Server },
        { name: 'Python', icon: Code },
        { name: 'Flask', icon: Server },
        { name: 'Genkit', icon: Bot },
    ],
  },
  {
    title: 'Database & APIs',
    icon: Database,
    skills: [
        { name: 'MongoDB', icon: Database },
        { name: 'PostgreSQL', icon: Database },
        { name: 'MySQL', icon: Database },
        { name: 'Firebase', icon: Cloudy },
        { name: 'Supabase', icon: Cloudy },
        { name: 'Redis', icon: DatabaseZap },
        { name: 'REST APIs', icon: Share2 },
        { name: 'GraphQL', icon: Share2 },
    ],
  },
  {
    title: 'Programming',
    icon: Puzzle,
    skills: [
        { name: 'Java', icon: Code },
        { name: 'C', icon: Code },
        { name: 'Python', icon: Code },
        { name: 'Data Structures & Algorithms', icon: GitBranch },
        { name: 'Object-Oriented Programming (OOP)', icon: CircleDot },
    ],
  },
  {
    title: 'AI/ML',
    icon: BrainCircuit,
    skills: [
        { name: 'Gemini', icon: Bot },
        { name: 'OpenAI', icon: Bot },
        { name: 'LangChain', icon: Share2 },
        { name: 'Hugging Face', icon: Bot },
        { name: 'ML Concepts (LLM)', icon: Brain },
    ],
  },
  {
    title: 'Development Practices',
    icon: Wrench,
    skills: [
        { name: 'Agile Development', icon: Workflow },
        { name: 'CI/CD', icon: Workflow },
        { name: 'Documentation', icon: PenTool },
        { name: 'Testing', icon: CheckCircle },
        { name: 'Scalability', icon: Zap },
        { name: 'Security', icon: CheckCircle },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Terminal,
    skills: [
        { name: 'Git', icon: GitBranch },
        { name: 'GitHub', icon: Github },
        { name: 'Docker', icon: Component },
        { name: 'VS Code', icon: Code },
        { name: 'Postman', icon: Search },
        { name: 'Figma', icon: Brush },
        { name: 'Vercel', icon: Cloudy },
        { name: 'Netlify', icon: Cloudy },
        { name: 'Render', icon: Cloudy },
    ],
  },
   {
    title: 'Microsoft Technologies',
    icon: Mic,
    skills: [
        { name: 'MS-Excel', icon: Code },
        { name: 'MS-Word', icon: Code },
        { name: 'MS-PowerPoint', icon: Code },
        { name: 'Power BI', icon: Database },
        { name: 'MS-Azure', icon: Cloudy },
    ],
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: [
        { name: 'Problem Solving', icon: Puzzle },
        { name: 'Fast Learner', icon: Brain },
        { name: 'Critical Thinking', icon: BrainCircuit },
        { name: 'Communication', icon: Mic },
        { name: 'Team Collaboration', icon: Users },
        { name: 'Agile Mindset', icon: Workflow },
    ],
  },
];


export const PROJECTS = [
  {
    title: 'ConfessCode',
    description: 'An anonymous confession platform exclusively for developers to share thoughts and experiences without revealing their identity.',
    longDescription: 'ConfessCode is a secure and anonymous space where developers can post confessions, share stories, and discuss topics freely. It uses advanced authentication and database encryption to ensure user privacy. The platform is built with a modern tech stack for a seamless and responsive experience.',
    tags: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Genkit', 'TypeScript', 'Zod'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-confess-code')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-confess-code')?.imageHint || '',
    demoUrl: 'https://concode.vercel.app/',
    repoUrl: 'https://github.com/HakkanShah/ConfessCode',
  },
  {
    title: 'VerifyAI',
    description: 'A powerful tool that uses deep learning to detect deepfakes in videos and identify fake news articles.',
    longDescription: 'VerifyAI leverages state-of-the-art deep learning models to analyze video content for signs of manipulation and scrutinizes text-based news articles for common indicators of misinformation. The goal is to provide users with a reliable tool to combat the spread of fake content.',
    tags: ['Python', 'TensorFlow', 'React', 'Flask', 'Deep Learning'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-verify-ai')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-verify-ai')?.imageHint || '',
    demoUrl: 'https://verifyai-nine.vercel.app/',
    repoUrl: 'https://github.com/HakkanShah/VerifyAI',
  },
  {
    title: 'AluChat',
    description: 'A dual-personality AI chatbot that can switch between a sweet, helpful assistant and a witty, savage companion.',
    longDescription: 'AluChat offers a unique conversational experience by allowing users to switch its personality. The "sweet" mode provides helpful and polite responses, while the "savage" mode engages with witty, humorous, and sometimes sarcastic replies. This project explores the use of GenAI for creating dynamic and engaging user interactions.',
    tags: ['GenAI', 'Next.js', 'Firebase', 'Framer Motion'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-alu-chat')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-alu-chat')?.imageHint || '',
    demoUrl: 'https://aluchat.netlify.app/',
    repoUrl: 'https://github.com/HakkanShah/AluChat',
  },
    {
    title: 'MemeMate',
    description: 'A unique social media and dating app designed for meme lovers to connect, share, and find their match.',
    longDescription: 'MemeMate combines the fun of social media with the excitement of dating apps. Users can share their favorite memes, react to others\', and connect with people who share their sense of humor. The matching algorithm is based on meme preferences and interaction styles.',
    tags: ['React Native', 'Firebase', 'Node.js', 'Express.js'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-meme-mate')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-meme-mate')?.imageHint || '',
    demoUrl: 'https://mememate.netlify.app/',
    repoUrl: 'https://github.com/HakkanShah/MemeMate',
  },
  {
    title: 'ReelXtract',
    description: 'A simple and efficient tool to download Instagram Reels videos quickly and easily.',
    longDescription: 'ReelXtract provides a straightforward way for users to download Instagram Reels for offline viewing. The user just needs to paste the Reel link, and the tool fetches and provides a direct download link for the video in high quality.',
    tags: ['Python', 'Flask', 'HTML/CSS', 'JavaScript'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-reel-xtract')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-reel-xtract')?.imageHint || '',
    demoUrl: 'https://hakkanshah.github.io/ReelXtract/',
    repoUrl: 'https://github.com/HakkanShah/ReelXtract',
  },
  {
    title: 'BuildMyCV',
    description: 'A streamlined tool to generate professional-looking CVs from user-provided information in minutes.',
    longDescription: 'BuildMyCV simplifies the resume-building process. Users can input their professional, educational, and personal details, and the application formats them into a clean, modern, and downloadable CV, ready for job applications.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-build-cv')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-build-cv')?.imageHint || '',
    demoUrl: 'https://cvbanao.netlify.app/',
    repoUrl: 'https://github.com/HakkanShah/BuildMyCV',
  },
  {
    title: 'Project Alpha',
    description: 'A cutting-edge web platform utilizing AI to deliver personalized user experiences. Built with a futuristic mindset.',
    longDescription: 'Project Alpha is a conceptual platform designed to showcase the power of generative AI in creating deeply personalized user journeys. It adapts its content, layout, and recommendations in real-time based on user interaction, demonstrating a future-forward approach to web development.',
    tags: ['Next.js', 'GenAI', 'Tailwind CSS', 'GraphQL'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-1')?.imageHint || '',
    demoUrl: 'https://jhatugame.vercel.app/',
    repoUrl: 'https://github.com/HakkanShah/Hit-The-Jhatu',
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
  { name: 'Bengali', icon: Languages },
];
