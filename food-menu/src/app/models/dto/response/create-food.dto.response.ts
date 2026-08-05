export interface CreateIngredientDto {
  ingredientId: string;
  ingredientName: string;
  ingredientWeightKg: number;
}

export interface CreateFoodResponseDto {
  foodId: string;
  foodName: string;
  foodPrice: number;
  foodTypeId: string;
  active: boolean;
  ingredients: CreateIngredientDto[];
}
