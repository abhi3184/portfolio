import { Component } from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { staggerTestimonials } from '../../animation';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.css',
  animations :[staggerTestimonials]
})
export class TestimonialComponent {
  testimonials = [
    {
      name: 'John Doe',
      role: 'Project Manager',
      quote: 'Abhijit is an amazing developer! Delivered all projects on time with top quality.',
      image: 'https://i.pravatar.cc/150?img=10'
    },
    {
      name: 'Jane Smith',
      role: 'Team Lead',
      quote: 'Highly professional and clean code. Angular + .NET skills are top notch!',
      image: 'https://i.pravatar.cc/150?img=20'
    },
    {
      name: 'Michael Brown',
      role: 'CTO',
      quote: 'Great problem-solving skills and eye for design. Highly recommend working with Abhijit.',
      image: 'https://i.pravatar.cc/150?img=30'
    }
  ];
}

