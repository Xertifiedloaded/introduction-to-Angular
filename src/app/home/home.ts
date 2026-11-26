import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // signal() stores reactive state.
  // When the value changes, Angular updates the template automatically.
  message = signal('Welcome to my Angular application');

  // Event handler for when the user types something.
  // This method will run when the keyup event happens.
  keyUpHandler() {
    console.log('User typed something');
  }
}