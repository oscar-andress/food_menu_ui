import { Component, EventEmitter, inject, Output, output } from '@angular/core';
import { AdminUiStateService } from '../../../services/admin-ui-state.service';
import { LucideIconData, ScrollText, LucideAngularModule, Receipt, Printer } from 'lucide-angular';
import { AdminOrderDetail, OrderStatus } from '../../../models/admin-order.model';
import { AdminOrderService } from '../../../services/admin-order.service';
import { toUpdateRequestDto } from '../../../models/mapper/order.model.mapper';
import { UpdateOrderStatusResponseDto } from '../../../models/dto/response/order.model.dto.response';
import { Btn } from "../../../components/btn/btn.component";
import { CurrencyPipe, PercentPipe } from '@angular/common';

@Component({
  selector: 'app-orders-detail',
  imports: [LucideAngularModule, Btn, CurrencyPipe, PercentPipe],
  templateUrl: './orders-detail.component.html',
  styleUrl: './orders-detail.component.css',
})
export class OrdersDetailComponent {
  private adminUiStateService = inject(AdminUiStateService);
  private adminOrderService = inject(AdminOrderService);
  readonly ScrollText : LucideIconData = ScrollText;
  readonly OrderStatus = OrderStatus;
  readonly Receipt : LucideIconData = Receipt;
  readonly Printer : LucideIconData = Printer;
  @Output() completeOrPrintOrder = new EventEmitter<UpdateOrderStatusResponseDto>();
  selectedOrder = this.adminUiStateService.selectedOrder;
  error: string | null = null;


  closeOrderDetails() {
    this.selectedOrder.set(null);
  }

  orderCompleted(): boolean {
    return this.selectedOrder()?.status === OrderStatus.COMPLETED;
  }

  getFoodName(detail: AdminOrderDetail): string {
    return detail.foodName || 'Delicious Item';
  }
  
  getFoodImage(detail: AdminOrderDetail): string {
    return detail.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';
  }

  onCompleteOrPrintOrder(status: OrderStatus) {
    if (this.orderCompleted()) return;
    const request = toUpdateRequestDto(this.selectedOrder()!.orderId, status);
    this.adminOrderService.updateOrderStatus(request).subscribe({
      next: (updatedOrder) => {
        this.completeOrPrintOrder.emit(updatedOrder);
      },
      error: (err) => {
        this.error = 'Error update order status.'+ err;
      }
    });
  }

}
