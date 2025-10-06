import { Component } from '@angular/core';
import { fadeSlideUp } from '../../animation';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [fadeSlideUp]
})
export class HomeComponent {}
