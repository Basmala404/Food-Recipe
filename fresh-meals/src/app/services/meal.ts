import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class meal {
  private baseUrl = 'https://www.themealdb.com/api/json/v1/1';

  constructor(private http: HttpClient) {}

  // Get meals by search
  searchMeals(query: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search.php?s=${encodeURIComponent(query)}`);
  }

  // Get meal by ID
  getMealById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/lookup.php?i=${id}`);
  }

  // Get categories
  getCategories(): Observable<any> {
    return this.http.get(`${this.baseUrl}/categories.php`);
  }

  // Get meals by category
  getMealsByCategory(category: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/filter.php?c=${encodeURIComponent(category)}`);
  }

  getRandomMeal(): Observable<any> {
  return this.http.get(`${this.baseUrl}/categories.php`);
  }
}

