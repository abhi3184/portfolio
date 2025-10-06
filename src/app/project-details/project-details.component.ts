import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  screenshots: string[];
  tech: string[];
  role: string;
  liveLink?: string;
  githubLink?: string;
}

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailComponent implements OnInit {

  project!: ProjectDetail;

  projects: ProjectDetail[] = [
    {
      id: 1,
      title: 'E-Commerce Website',
      description: 'Angular + .NET Core online shopping app with payment integration, user authentication, and admin dashboard.',
      screenshots: [
        'https://i.pravatar.cc/600?img=12',
        'https://i.pravatar.cc/600?img=13',
        'https://i.pravatar.cc/600?img=14'
      ],
      tech: ['Angular', '.NET', 'Tailwind', 'SQL Server', 'AWS'],
      role: 'Full Stack Developer',
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app built with Angular and Firebase for task tracking, reminders, and collaborative features.',
      screenshots: [
        'https://i.pravatar.cc/600?img=15',
        'https://i.pravatar.cc/600?img=16',
        'https://i.pravatar.cc/600?img=17'
      ],
      tech: ['Angular', 'Firebase', 'Tailwind'],
      role: 'Frontend + Backend Developer',
      liveLink: '#',
      githubLink: '#'
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'Personal portfolio with smooth animations, responsive design, and multi-page sections.',
      screenshots: [
        'https://i.pravatar.cc/600?img=20',
        'https://i.pravatar.cc/600?img=21',
        'https://i.pravatar.cc/600?img=22'
      ],
      tech: ['Angular', 'Tailwind', 'Animations'],
      role: 'Frontend Developer',
      liveLink: '#',
      githubLink: '#'
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.project = this.projects.find(p => p.id === id)!;
  }

  goBack() {
    this.router.navigate(['/projects']);
  }
}
