import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeToggle } from './shared/theme-toggle/toggle-theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ThemeToggle],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tik-tak-toe');
}
