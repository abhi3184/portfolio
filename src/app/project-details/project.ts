import { Project } from './project-modal';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'E-Commerce App',
    description: 'Full-fledged Angular + .NET E-Commerce platform with cart, payments, and admin panel.',
    role: 'Frontend + Backend Developer',
    technologies: ['Angular', '.NET Core', 'Tailwind CSS', 'SQL Server'],
    screenshots: [
      'https://via.placeholder.com/600x400?text=Home',
      'https://via.placeholder.com/600x400?text=Product',
      'https://via.placeholder.com/600x400?text=Cart'
    ],
    liveUrl: 'https://example.com/ecommerce',
    githubUrl: 'https://github.com/abhijit/ecommerce'
  },
  {
    id: 2,
    title: 'Task Manager',
    description: 'Task management app with drag-drop tasks, Angular animations, and .NET backend APIs.',
    role: 'Full Stack Developer',
    technologies: ['Angular', '.NET Core', 'TypeScript', 'Tailwind CSS'],
    screenshots: [
      'https://via.placeholder.com/600x400?text=Dashboard',
      'https://via.placeholder.com/600x400?text=Tasks',
      'https://via.placeholder.com/600x400?text=Analytics'
    ],
    liveUrl: 'https://example.com/taskmanager',
    githubUrl: 'https://github.com/abhijit/taskmanager'
  }
];
