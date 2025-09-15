import { Github, Linkedin, Twitter } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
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

export const SKILLS = [
    { subject: 'Next.js', A: 95, fullMark: 100 },
    { subject: 'React', A: 90, fullMark: 100 },
    { subject: 'TypeScript', A: 90, fullMark: 100 },
    { subject: 'Node.js', A: 85, fullMark: 100 },
    { subject: 'UI/UX Design', A: 80, fullMark: 100 },
    { subject: 'GenAI', A: 75, fullMark: 100 },
];

export const PROJECTS = [
  {
    title: 'Project Alpha',
    description: 'A cutting-edge web platform utilizing AI to deliver personalized user experiences. Built with a futuristic mindset.',
    tags: ['Next.js', 'GenAI', 'Tailwind CSS'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-1')?.imageHint || '',
    link: '#',
  },
  {
    title: 'Project Beta',
    description: 'An interactive data visualization tool that renders complex datasets into beautiful, insightful dashboards.',
    tags: ['React', 'D3.js', 'Node.js'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-2')?.imageHint || '',
    link: '#',
  },
  {
    title: 'Project Gamma',
    description: 'A mobile application for real-time collaboration, designed with a sleek and intuitive user interface.',
    tags: ['React Native', 'Firebase', 'UX Design'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'project-3')?.imageHint || '',
    link: '#',
  },
];
