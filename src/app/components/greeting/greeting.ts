import { Component, input } from '@angular/core';

@Component({
  selector: 'app-greeting',
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.css',
})
export class Greeting {
  // Define a component input signal called 'message' in the parent component.
  // input() allows the parent component (Home) to pass data
  // into this child component, similar to props in React.
  //
  // <string> specifies that the input must be a string.
  // 'Default greeting' is the default value used when the
  // parent component doesn't pass a message.
  //
  // Because this is an input signal, we read its value by calling it:
  // message() instead of message.

  message = input<string>('Default greeting');
}