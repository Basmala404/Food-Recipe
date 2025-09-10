import { Component, Input } from '@angular/core';
import{RouterLink} from '@angular/router';
@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './recipe-card.html',
  styleUrls: ['./recipe-card.scss']
})
export class RecipeCard {
  @Input() meal: any;
  
}
