import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export const profileData = {
  name: 'Ogunkoya David',
  title: 'Fullstack Developer',
  email: 'davidogunkoya80@gmail.com',
  phone: '08050488519',
  location: 'Nigeria',
  cvUrl: 'https://cvn1a2.vercel.app/',
  linkedinUrl: 'https://www.linkedin.com/in/david-ogunkoya-aa31991b7/',
  githubUrl: 'https://github.com/Gbengs1o',
  profilePicture: PlaceHolderImages.find((img) => img.id === 'profile') as ImagePlaceholder,
  bio: 'Hi, I am David, a full-stack developer and more. I am a highly optimistic individual who doesn’t believe in impossibilities or run away from challenges. Over the years, I have worked as a contractor, freelancer, and developing my leadership skills by building my own companies and organizations. My major goal is to develop my country beyond recognition.',
};

export const experienceData = [
  {
    company: 'SMAHILE HUB',
    title: 'My First remote job as a fullstack developer',
    date: '04/2025',
    location: 'Remote',
    description: 'I was employed as a full-stack developer working remotely. I built WordPress sites for clients based on Figma designs, which can be seen on my portfolio site. I also led a small team of four to build a React Native app that helps individuals locate fuel stations in an area. This project can also be found on my site.',
    url: 'https://www.smahile.com/',
  },
  {
    company: 'Dovekings',
    title: 'My first personal Buisness',
    date: '2023',
    location: 'Nigeria',
    description: 'This was my very first business, building one-page sites for local businesses back when I was still a student. After graduating, however, it evolved into my first AI company, which is still running today. I utilize AI and integrate it for automation and more. The company is still active, and I am currently taking jobs. Our site will receive an update by January 2026.',
    url: 'https://dovekings.com/',
  },
  {
    company: 'OTK INDUSTRIES NIGERIA LIMITED',
    title: 'Freelance Web Developer',
    date: '2021',
    location: 'Nigeria',
    description: 'As a freelancer, this was my very first web project. I was tasked to develop a website that helped students to study using AI, back when AI was just fresh out of the box. The project was initially built on WordPress and later rebuilt using Next.js.',
    url: 'https://nigeria24.me/buwa-trading-co-ltd?utm_source=otk-industries-nigeria-limited',
  },
];

export const educationData = [
  {
    institution: 'FUTA',
    degree: 'Biotechnology',
    date: '01/2017 – 05/2024',
    location: 'Nigeria',
    description: 'I graduated with Second Class Honours, Upper Division, all while taking free courses in coding.',
  },
];

export const skillsData = {
  soft: [
    'Ability to communicate effectively',
    'Strong teamwork and collaboration',
    'Critical thinking and creative problem-solving',
    'Leadership, decision-making, and project management',
    'Time management, accountability, and reliability under pressure',
    'Honesty, Empathy, negotiation, and relationship building',
    'Adaptability, resilience, and continuous learning',
  ],
  hard: [
    {
      category: 'Frontend',
      skills: ['React.js', 'Next.js', 'Vue', 'Angular', 'React Native', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication (JWT/OAuth)'],
    },
    {
      category: 'Databases',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Supabase'],
    },
    {
      category: 'Tools & DevOps',
      skills: ['Git', 'Vercel', 'Render', 'Firebase'],
    },
  ],
};

export const portfolioData = {
  title: 'Seen',
  description: 'A side hustle I started, where I build standout websites for businesses:',
  projects: [
    {
      title: 'Hydrochill',
      url: 'https://www.hydrochill.online/',
      image: PlaceHolderImages.find((img) => img.id === 'hydrochill') as ImagePlaceholder,
    },
    {
      title: 'Alpine Tech HVAC',
      url: 'https://www.alpinetechhvac.com/',
      image: PlaceHolderImages.find((img) => img.id === 'alpine-tech') as ImagePlaceholder,
    },
    {
      title: 'Patrick',
      url: 'https://patrick-seven-chi.vercel.app/',
      image: PlaceHolderImages.find((img) => img.id === 'patrick') as ImagePlaceholder,
    },
  ],
};
