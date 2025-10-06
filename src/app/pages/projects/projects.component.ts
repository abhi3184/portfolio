import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, style, transition, animate, query, stagger } from '@angular/animations';

export const staggerProjects = trigger('staggerProjects', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(100, [animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))])
    ], { optional: true })
  ])
]);

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  category: string;
  link?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  animations: [staggerProjects]
})
export class ProjectsComponent {

  constructor(private router: Router) {}

  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'Angular + .NET Core application for online shopping with payment integration.',
      image: 'https://i.pravatar.cc/400?img=12',
      tech: ['Angular', '.NET', 'Tailwind'],
      category: 'angular',
      link: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app built with Angular and Firebase for task tracking.',
      image: 'https://i.pravatar.cc/400?img=15',
      tech: ['Angular', 'Tailwind'],
      category: 'dotnet',
      link: '#'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Personal portfolio using Angular, Tailwind, and smooth animations.',
      image: 'https://i.pravatar.cc/400?img=20',
      tech: ['Angular', 'Tailwind'],
      category: 'tailwind',
      link: '#'
    }
  ];

  filteredProjects: Project[] = [...this.projects];

  filterProjects(category: string) {
    if (category === 'all') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === category);
    }
  }

  viewProject(projectId: number) {
    this.router.navigate(['/project', projectId]);
  }
}
