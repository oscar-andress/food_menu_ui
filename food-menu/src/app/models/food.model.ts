import { Ingredient } from "./ingredient.model";

export interface Food {
    foodId: string;
    foodName: string;
    foodPrice: number;
}

export interface FoodWithIngredients extends Food {
    ingredients: Ingredient[];
}