import { Component } from '@angular/core';
import { fadeSlideUpContact } from '../../animation';
 
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  animations: [fadeSlideUpContact]
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    console.log('Form Submitted', this.contact);
    alert('Thank you! Your message has been submitted.');
    this.contact = { name: '', email: '', message: '' };
  }
}
