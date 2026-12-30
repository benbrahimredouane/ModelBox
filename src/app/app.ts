import { Component, signal } from '@angular/core';

import { Catalogue } from './features/catalogue/catalogue.component';
import { Nav } from './shared/components/navbar/navbar';
import { footer } from './shared/components/footer/footer';


@Component({
  imports: [Catalogue, Nav, footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('modelbox');
}
