export interface Project {
  id: number;
  title: string;
  description: string;
  role: string;
  technologies: string[];
  screenshots: string[];
  liveUrl?: string;
  githubUrl?: string;
}
