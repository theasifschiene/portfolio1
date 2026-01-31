
import { Project, Skill } from './types';
import { ASSETS } from './media';

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'f1',
    title: 'AI Virtual Try-On System',
    description: 'Problem: High return rates due to online sizing uncertainty. Solution: Built a Blender CLI pipeline using MediaPipe to generate 1:1 scale 3D body clones. Outcome: Enabled accurate virtual dress fitting on personalized avatars, significantly reducing visualization friction.',
    technologies: ['React.js', 'DRF', 'OpenCV', '3D Cloning', 'Blender CLI'],
    type: 'featured',
    image: ASSETS.PROJECT_IMAGES.virtualTryOn 
  },
  {
    id: 'f2',
    title: 'dua.app (Social & Job Ecosystem)',
    description: 'Problem: Fragmented social apps lack integrated professional utility. Solution: Engineered a unified ecosystem with real-time WebRTC chat, Reels, and an AI job portal. Outcome: Streamlined social networking and job-seeking into a single, high-performance Django-Angular hub.',
    technologies: ['Angular', 'Python', 'DRF', 'WebSockets', 'WebRTC', 'Job Portal'],
    type: 'featured',
    image: ASSETS.PROJECT_IMAGES.duaApp
  },
  {
    id: 'f3',
    title: 'Donation Platform',
    description: 'Problem: Insecure payment gateways and manual tracking hindered child welfare fundraising. Solution: Developed a secure Django platform with Stripe integration and dynamic dashboards. Outcome: Automated fundraising operations while increasing donor trust through transparent transaction processing.',
    technologies: ['Django', 'DRF', 'Stripe', 'Child Welfare', 'Fintech'],
    type: 'featured',
    image: ASSETS.PROJECT_IMAGES.donation
  },
  {
    id: 'f4',
    title: 'Library Management System',
    description: 'Problem: Legacy library systems suffer from slow data retrieval and weak access controls. Solution: Designed a modern RBAC system with optimized PostgreSQL queries. Outcome: Transformed administrative workflows and provided users with a lightning-fast, secure borrowing experience.',
    technologies: ['Django', 'Python', 'RBAC', 'PostgreSQL'],
    type: 'featured',
    image: ASSETS.PROJECT_IMAGES.library
  },
  {
    id: 'f5',
    title: 'E-Commerce Website',
    description: 'Problem: Scaling B2C sales often leads to inventory synchronization errors and latency. Solution: Scaled a robust platform using Redis caching and Dockerized deployments. Outcome: Delivered a production-ready sales engine capable of handling high-concurrency traffic with seamless real-time inventory updates.',
    technologies: ['Python', 'Django', 'Stripe', 'Redis', 'Docker'],
    type: 'featured',
    image: ASSETS.PROJECT_IMAGES.ecommerce
  }
];

export const MINI_PROJECTS: Project[] = [
  { id: 'm1', title: 'Weather App', description: 'Live tracking via OpenWeather API.', technologies: ['React', 'API'], type: 'mini' },
  { id: 'm2', title: 'To-Do List Static', description: 'Advanced task management with persistent storage.', technologies: ['JavaScript', 'LocalStorage'], type: 'mini' },
  { id: 'm3', title: 'Restaurant Website', description: 'Elegant landing page for high-end dining.', technologies: ['HTML', 'Tailwind'], type: 'mini' },
  { id: 'm4', title: 'Python DRF Utility', description: 'Backend tool for rapid API development.', technologies: ['Python', 'DRF'], type: 'mini' },
  { id: 'm5', title: 'Angular Tasker', description: 'Workflow management for developers.', technologies: ['Angular', 'RxJS'], type: 'mini' },
  { id: 'm6', title: 'Expense Hub', description: 'Personal finance tracker with data visualization.', technologies: ['Chart.js', 'React'], type: 'mini' },
  { id: 'm7', title: 'Portfolio Kit', description: 'High-performance portfolio architecture.', technologies: ['React', 'Tailwind'], type: 'mini' },
  { id: 'm8', title: 'Real-time Chat', description: 'Socket-based messaging application.', technologies: ['DRF', 'WebSockets'], type: 'mini' }
];

export const SKILLS_DETAILED = [
  { name: 'Python', icon: 'fa-brands fa-python', color: 'text-blue-500' },
  { name: 'Django', icon: 'fa-solid fa-leaf', color: 'text-green-700' },
  { name: 'DRF', icon: 'fa-solid fa-gears', color: 'text-red-500' },
  { name: 'Angular', icon: 'fa-brands fa-angular', color: 'text-red-600' },
  { name: 'React', icon: 'fa-brands fa-react', color: 'text-cyan-400' },
  { name: 'REST API', icon: 'fa-solid fa-cloud-arrow-down', color: 'text-blue-400' },
  { name: 'JWT', icon: 'fa-solid fa-shield-halved', color: 'text-yellow-500' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: 'text-orange-500' },
  { name: 'GitHub', icon: 'fa-brands fa-github', color: 'text-slate-800 dark:text-white' },
  { name: 'Stripe', icon: 'fa-brands fa-stripe', color: 'text-indigo-500' },
  { name: 'Redis', icon: 'fa-solid fa-bolt-lightning', color: 'text-red-500' },
  { name: 'WebSockets', icon: 'fa-solid fa-plug', color: 'text-blue-600' },
  { name: 'WebRTC', icon: 'fa-solid fa-tower-broadcast', color: 'text-green-500' },
  { name: 'Docker', icon: 'fa-brands fa-docker', color: 'text-blue-500' },
  { name: 'Linux', icon: 'fa-brands fa-linux', color: 'text-slate-700 dark:text-slate-300' },
  { name: 'API Integration', icon: 'fa-solid fa-circle-nodes', color: 'text-purple-500' },
  { name: 'Authentication', icon: 'fa-solid fa-user-check', color: 'text-emerald-500' },
  { name: 'Authorization', icon: 'fa-solid fa-lock-open', color: 'text-amber-600' },
  { name: 'MVC Architecture', icon: 'fa-solid fa-diagram-project', color: 'text-indigo-600' }
];

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/asifjuman/',
  github: 'https://github.com/theasifschiene',
  email: 'asifjuman56@gmail.com',
  whatsapp: 'https://wa.me/917561092156'
};
