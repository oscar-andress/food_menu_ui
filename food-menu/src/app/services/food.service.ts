import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { FoodWithIngredients } from "../models/food.model";
import { Page } from "../models/page.model";
import { Ingredient } from "../models/ingredient.model";

@Injectable({
    providedIn: 'root'
})
export class FoodService {
    private apiUrl = 'http://localhost:8080/api/v1/menus/foods';

    constructor(private http: HttpClient) { }

    getFoods(foodTypeId: string, pageNumber: number, pageSize: number): Observable<Page<FoodWithIngredients>> {
        return this.http.get<Page<FoodWithIngredients>>(`${this.apiUrl}/${foodTypeId}/${pageNumber}/${pageSize}`);
    }

    getfoodIngredientNames(ingredients: Ingredient[]): string[] {
        return ingredients.map(ingredient => ingredient.ingredientName)
    }
    
}