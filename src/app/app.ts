import { Component, signal } from '@angular/core';

import { Catalogue } from './features/catalogue/catalogue.component';
import { Nav } from './shared/components/navbar/navbar';
import { footer } from './shared/components/footer/footer';
import { RouterOutlet } from '@angular/router';


@Component({
  imports: [ Nav, footer , RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('modelbox');



}
