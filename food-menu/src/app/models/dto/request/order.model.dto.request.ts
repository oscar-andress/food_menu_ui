import { OrderStatus } from "../../admin-order.model";

export interface OrderRequestDto {
  orderTotal: number;
  orderSubtotal: number;
  orderTax: number;
  orderDetails: OrderDetailsRequestDto[];
}

export interface OrderDetailsRequestDto {
    foodId: string;
    quantity: number;
    price: number;
}

export interface UpdateOrderStatusRequestDto {
  orderId: string;
  orderStatus: OrderStatus;
}