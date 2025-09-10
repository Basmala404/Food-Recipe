import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { meal} from '../../services/meal';
import { RecipeCard} from '../../components/recipe-card/recipe-card';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink, RecipeCard],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  meals: any[] = [];
  loading = true;

  constructor(private mealService: meal) {}

  ngOnInit(): void {
    this.load('chicken');
  }
  load(query: string) {
    this.loading = true;
    this.mealService.searchMeals(query).subscribe((data: any) => {
      this.meals = data.meals;
      this.loading = false;
    });
  }

}
