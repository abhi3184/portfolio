import { Component } from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { staggerServices } from '../../animation';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
  animations: [staggerServices]
})
export class ServicesComponent {

}
