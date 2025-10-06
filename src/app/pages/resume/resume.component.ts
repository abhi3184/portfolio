import { Component } from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { staggerResume } from '../../animation';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
  animations: [staggerResume]
})
export class ResumeComponent {

}
