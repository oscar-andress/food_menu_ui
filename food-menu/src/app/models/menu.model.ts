export interface FoodType {
  foodTypeId: string;
  foodTypeName: string;
}

export interface Menu {
  menuId: string;
  menuTitle: string;
  menuDescription: string;
  menuCreatedAt: string;
  foodTypes: FoodType[];
}
