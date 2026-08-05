export interface AdminOrderDetail {
  orderDetailId: string;
  orderId: string;
  foodId: string;
  quantity: number;
  price: number;
  foodName: string;
  imageUrl?: string;
}

export interface AdminOrder {
  orderId: string;
  orderNumber: string;
  orderDate: string;
  orderTotal: number;
  orderSubtotal: number;
  orderTax: number;
  status: OrderStatus;
  orderDetails: AdminOrderDetail[];
}

export enum OrderStatus {
  ALL = 'ALL',
  PENDING = 'PENDING',
  PREPARING = 'PREPARING',
  COMPLETED = 'COMPLETED'
}
