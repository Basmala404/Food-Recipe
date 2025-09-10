import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { meal } from '../../services/meal';
import { RecipeCard } from '../../components/recipe-card/recipe-card';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterModule, RecipeCard],
  templateUrl: './categories.html',
  styleUrls: ['./categories.scss']
})
export class Categories implements OnInit {
  categories: any[] = [];
  meals: any[] = [];
  loadingCats = true;
  loadingMeals = false;

  constructor(private svc: meal, private router: Router) {}

  ngOnInit() {
    this.svc.getCategories().subscribe((res: any) => {
      this.categories = res?.categories ?? [];
      this.loadingCats = false;
    });
  }

  showCategory(cat: string) {
    this.loadingMeals = true;
    this.svc.getMealsByCategory(cat).subscribe((res: any) => {
      this.meals = res?.meals ?? [];
      this.loadingMeals = false;
    });
  }
}
