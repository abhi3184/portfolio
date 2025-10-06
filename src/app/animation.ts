import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

export const fadeSlideUp = trigger('fadeSlideUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(20px)' }),
    animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ])
]);

export const fadeSlideDown = trigger('fadeSlideDown', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(-20px)' }),
    animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ])
]);

export const staggerProjects = trigger('staggerProjects', [
  transition(':enter', [
    query('.project-card', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(150, [
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);

export const staggerTestimonials = trigger('staggerTestimonials', [
  transition(':enter', [
    query('.testimonial-card', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(150, [
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);


export const staggerResume = trigger('staggerResume', [
  transition(':enter', [
    query('li', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(150, [
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);



export const staggerServices = trigger('staggerServices', [
  transition(':enter', [
    query('div', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(150, [
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);


export const fadeSlideUpContact = trigger('fadeSlideUpContact', [
  transition(':enter', [
    query('div, form', [
      style({ opacity: 0, transform: 'translateY(20px)' }),
      stagger(200, [
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ], { optional: true })
  ])
]);