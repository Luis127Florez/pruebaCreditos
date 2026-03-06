import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Credits } from './credits/credits';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Credits],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('front');
}
