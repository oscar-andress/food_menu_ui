export interface OrderDetails {
  foodId: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface OrderSummary {
  subtotal: number;
  deliveryFee: number;
  taxes: number;
  total: number;
}

export interface Order {
  orderTotal: number;
  orderDetails: OrderDetails[];
  summary: OrderSummary;
}
