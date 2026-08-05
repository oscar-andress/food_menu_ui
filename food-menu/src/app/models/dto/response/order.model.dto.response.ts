import { OrderStatus } from "../../admin-order.model";

export interface OrderResponseDto {
  orderNumber: string;
}

export interface UpdateOrderStatusResponseDto {
  orderId: string;
  status: OrderStatus;
}