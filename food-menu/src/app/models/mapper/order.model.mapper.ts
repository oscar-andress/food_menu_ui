import { OrderStatus } from "../admin-order.model";
import { OrderRequestDto, UpdateOrderStatusRequestDto } from "../dto/request/order.model.dto.request";
import { OrderDetails } from "../order.model";

export function toOrderRequestDto(total: number, subtotal: number, tax: number,  orderDetails: OrderDetails []): OrderRequestDto {
    return {
      orderTotal: total,
      orderSubtotal: subtotal,
      orderTax: tax,
      orderDetails: orderDetails,
    };
}

export function toUpdateRequestDto(orderId: string, orderStatus: OrderStatus): UpdateOrderStatusRequestDto {
  return {
    orderId: orderId,
    orderStatus: orderStatus
  }
}