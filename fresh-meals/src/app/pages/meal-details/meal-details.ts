import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { meal } from '../../services/meal'; 

@Component({
  selector: 'app-meal-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meal-details.html',
  styleUrls: ['./meal-details.scss']
})
export class MealDetails implements OnInit {

  mealData: any = null;
  loading: boolean = true; 

  constructor(
    private route: ActivatedRoute,
    private mealService: meal,
    
  ) {}

  ngOnInit(): void {
    const mealId = this.route.snapshot.paramMap.get('id');

    if (mealId) {
      this.mealService.getMealById(mealId).subscribe(response => {
        this.mealData = response.meals[0];
        this.loading = false; 
      });
    }
  }

  ingredients(): string[] {
    const list: string[] = [];
    if (!this.mealData) {
      return list; 
    }

    for (let i = 1; i <= 20; i++) {
      const ingredient = this.mealData['strIngredient' + i];
      const measure = this.mealData['strMeasure' + i];

      if (ingredient && ingredient.trim() !== '') {
        list.push(`${measure} - ${ingredient}`);
      }
    }
    return list;
  }

  addToFavourites(meal: any): void {
    console.log('Added to favourites:', meal);
    alert(`"${meal.strMeal}" has been added to your favourites!`);
   }
  }


