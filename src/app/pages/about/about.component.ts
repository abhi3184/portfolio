import { Component } from '@angular/core';
import { fadeSlideUp } from '../../animation';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  animations: [fadeSlideUp]
})
export class AboutComponent {}
