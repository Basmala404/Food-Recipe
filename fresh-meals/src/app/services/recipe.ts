import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'https://www.themealdb.com/api/json/v1/1/';

  constructor(private http: HttpClient) {}

  getMealsByName(name: string): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}search.php?s=${name}`).pipe(
      map(res => res.meals || [])
    );
  }

  getMealById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}lookup.php?i=${id}`).pipe(
      map(res => res.meals[0])
    );
  }

  getRandomMeal(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}random.php`).pipe(
      map(res => res.meals[0])
    );
  }
}
