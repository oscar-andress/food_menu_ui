import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { TopHeaderComponent } from '../../components/top-header/top-header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { LucideAngularModule, LucideIconData, UtensilsCrossed, CircleCheck } from 'lucide-angular';
import { toOrderRequestDto } from '../../models/mapper/order.model.mapper';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, RouterModule, TopHeaderComponent, FooterComponent, LucideAngularModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class Orders {

  private orderService = inject(OrderService);
  private router = inject(Router);
  readonly UtensilsCrossed: LucideIconData = UtensilsCrossed;
  readonly CircleCheck: LucideIconData = CircleCheck;
  readonly TAX_RATE = 0.12;

  orderDetails = this.orderService.orderDetails;
  orderDetailsCount = this.orderService.orderDetailsCount;
  isOrdered = signal(false);
  orderNumber = signal<string | null>(null);

  subtotal = computed(() =>
    this.orderDetails().reduce((acc, item) => acc + item.price * item.quantity, 0)
  );

  taxes = computed(() =>
    parseFloat((this.subtotal() * this.TAX_RATE).toFixed(2))
  );

  total = computed(() =>
    parseFloat((this.subtotal() + this.taxes()).toFixed(2))
  );

  increment(itemId: string): void {
    this.orderService.increment(itemId);
  }

  decrement(itemId: string): void {
    this.orderService.decrement(itemId);
  }

  goToMenu(): void {
    this.router.navigate(['/menus/550e8400-e29b-41d4-a716-446655440000']);
  }

  confirmOrder(): void {
    const order = toOrderRequestDto(this.total(), this.subtotal(), this.taxes(), this.orderDetails());

    this.orderService.postOrder(order).subscribe({
      next: (data) => {
        this.orderService.clear();
        this.orderNumber.set(data.orderNumber);
        this.isOrdered.set(true);
      },
      error: (error) => {
        console.error('Error post order', error);
      }
    });
  }
}
