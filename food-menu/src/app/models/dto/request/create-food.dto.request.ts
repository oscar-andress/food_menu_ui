export interface CreateFoodRequestDto {
  foodName: string;
  foodPrice: string;
  foodTypeId: string;
  active: boolean;
  ingredientIds: string[];
}
