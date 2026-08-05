import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateFoodRequestDto } from '../models/dto/request/create-food.dto.request';
import { CreateFoodResponseDto } from '../models/dto/response/create-food.dto.response';
import { FoodWithIngredients } from '../models/food.model';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root'
})
export class MenuEditorService {
  private baseUrl = 'http://127.0.0.1:8080/api/v1/menus';

  constructor(private http: HttpClient) {}

  createFood(request: CreateFoodRequestDto): Observable<CreateFoodResponseDto> {
    return this.http.post<CreateFoodResponseDto>(`${this.baseUrl}/food`, request);
  }

  getFoods(foodTypeId: string, page: number, size: number): Observable<Page<FoodWithIngredients>> {
    return this.http.get<Page<FoodWithIngredients>>(`${this.baseUrl}/foods/${foodTypeId}/${page}/${size}`);
  }
}
