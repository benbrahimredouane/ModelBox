import { Component, input } from '@angular/core';
import { Model } from '../../core/models/model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-model-card',
  styleUrl: './model-card.css',
  templateUrl: './model-card.html',
})
export class ModelCard {
  model = input.required<Model>();
}
