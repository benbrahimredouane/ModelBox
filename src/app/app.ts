import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { info } from './components/navbar/navbar';
import { catalogue } from './components/catalogue/catalogue.component';

@Component({
  imports: [RouterOutlet, info, catalogue],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('modelbox');
}
