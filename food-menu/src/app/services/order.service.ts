import { Injectable, signal, computed, inject } from '@angular/core';
import { FoodWithIngredients } from '../models/food.model';
import { OrderDetails } from '../models/order.model';
import { HttpClient } from '@angular/common/http';
import { OrderRequestDto } from '../models/dto/request/order.model.dto.request';
import { OrderResponseDto } from '../models/dto/response/order.model.dto.response';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private httpClient = inject(HttpClient);
  private _orderDetails = signal<OrderDetails[]>([]);
  readonly orderDetails = this._orderDetails.asReadonly();
  readonly orderDetailsCount = computed(() =>
    this._orderDetails().reduce((acc, i) => acc + i.quantity, 0)
  );

  postOrder(orderDetails:OrderRequestDto) {
    return this.httpClient.post<OrderResponseDto>('http://localhost:8080/api/v1/menus/orders', orderDetails);
  }

  addItem(food: FoodWithIngredients): void {
    this._orderDetails.update(current => {
      const existing = current.find(o => o.foodId === food.foodId);
      if (existing) {
        return current.map(o =>
          o.foodId === food.foodId ? { ...o, quantity: o.quantity + 1 } : o
        );
      }
      const description = food.ingredients?.map(ing => ing.ingredientName).join(', ') ?? '';
      return [
        ...current,
        {
          foodId: food.foodId,
          name: food.foodName,
          description,
          price: food.foodPrice,
          quantity: 1,
          imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
        },
      ];
    });
  }

  increment(foodId: string): void {
    this._orderDetails.update(items =>
      items.map(i => (i.foodId === foodId ? { ...i, quantity: i.quantity + 1 } : i))
    );
  }

  decrement(foodId: string): void {
    this._orderDetails.update(items =>
      items
        .map(i => (i.foodId === foodId ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i))
        .filter(i => i.quantity > 0)
    );
  }

  clear(): void {
    this._orderDetails.set([]);
  }
}
