import { Component, inject, OnInit, signal, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { AdminOrderService } from '../../services/admin-order.service';
import { AdminOrder, OrderStatus } from '../../models/admin-order.model';
import { Page } from '../../models/page.model';
import { MenuService } from '../../services/menu.service';
import { Menu } from '../../models/menu.model';
import { ActivatedRoute, Router } from '@angular/router';
import { LucideIconData, LucideAngularModule, NotepadText, LayoutDashboard } from 'lucide-angular';
import { SidebarComponent } from "../../components/sidebar/sidebar.component";
import { TopBarComponent } from "../../components/top-bar/top-bar.component";
import { AdminUiStateService } from '../../services/admin-ui-state.service';
import { DatePickerComponent } from '../../components/date-picker/date-picker.component';
import { DatePickerService } from '../../services/date-picker.service';
import { FilterChipComponent } from '../../components/filter-chip/filter-chip.component';
import { OrdersDetailComponent } from './orders-detail/orders-detail.component';
import { UpdateOrderStatusResponseDto } from '../../models/dto/response/order.model.dto.response';
import { DatePicker } from '../../models/date-picker.model';
import { InfiniteScrollDirective } from "../../directives/infinite-scroll.directive";
import { PageHeader } from "../../components/page-header/page-header.component";

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, SidebarComponent,
    TopBarComponent, DatePickerComponent, FilterChipComponent,
    OrdersDetailComponent, InfiniteScrollDirective, PageHeader],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.css'
})
export class AdminOrders implements OnInit {
  private adminOrderService = inject(AdminOrderService);
  private adminUiStateService = inject(AdminUiStateService);
  private datePickerService = inject(DatePickerService);
  private menuService = inject(MenuService);
  private route = inject(ActivatedRoute)
  private router = inject(Router);
  readonly NotepadText : LucideIconData = NotepadText;
  readonly LayoutDashboard : LucideIconData = LayoutDashboard;
  readonly OrderStatus = OrderStatus;
  readonly orderFilters = [OrderStatus.ALL, OrderStatus.PENDING, OrderStatus.PREPARING, OrderStatus.COMPLETED];
  activeFilters = signal<OrderStatus[]>([OrderStatus.ALL]);
  startDate = signal<Date>(new Date(new Date().setDate(new Date().getDate() - 30)));
  endDate = signal<Date>(new Date());
  ordersPage = signal<Page<AdminOrder> | null>(null);
  selectedOrder = this.adminUiStateService.selectedOrder;
  isLoading = signal<boolean>(false);
  error: string | null = null;
  menu = signal<Menu | null>(null);
  currentPage = signal<number>(0);
  pageSize = signal<number>(10);
  
  get isDesktop(): boolean {
    return window.innerWidth > 992;
  }

  applyDateRange(datePicker: DatePicker): void {
    this.startDate.set(datePicker.startDate);
    this.endDate.set(datePicker.endDate);
    this.currentPage.set(0);
    this.loadOrders(this.activeFilters(), true);
  }

  ngOnInit() {
    const menuId = this.route.snapshot.paramMap.get('menuId');
    if (menuId) {
      this.fetchMenu(menuId);
      this.loadOrders(this.activeFilters());
    } else {
      this.error = 'No menu ID provided.';
      this.isLoading.set(false);
    }
  }

  tryLoadMore() {
    const page = this.ordersPage();
    if (!this.isLoading() && page && this.currentPage() < page.totalPages) {
      this.loadOrders(this.activeFilters());
    }
  }

  loadOrders(filters: OrderStatus[], reset = false) {
    const page = reset ? 0 : this.currentPage();
    
    this.isLoading.set(true);
    const start = this.datePickerService.getFormattedDate((this.startDate()));
    const end = this.datePickerService.getFormattedDate((this.endDate()));
    
    this.adminOrderService.getOrders(start, end, page, this.pageSize(), filters).subscribe({
      next: (data) => {
        if (reset) {
          if (data.content.length > 0 && this.isDesktop) {
            this.selectOrder(data.content[0]);
          }
          this.ordersPage.set(data);
        } else if (data.content.length > 0 && this.currentPage() == 0) {
          if (this.isDesktop) this.selectOrder(data.content[0]);
          this.ordersPage.set(data);
        } else {
          this.ordersPage.update(prev => ({
            ...data,
            content: [...prev!.content, ...data.content]
          }));
        }
        
        if(data.content.length == 0) this.selectedOrder.set(null);
        this.currentPage.set(page + 1);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching admin orders:', err);
        this.isLoading.set(false);
      }
    });
  }

  selectOrder(order: AdminOrder) {
    if (!this.isDesktop && this.datePickerService.isDatePickerOpen() == true) this.datePickerService.toggle();
    this.selectedOrder.set(order);
  }

  applySetFilter(filters: OrderStatus[]) {
    this.activeFilters.set(filters);
    this.loadOrders(this.activeFilters(), true);
  }

  get filteredOrders(): AdminOrder[] {
    return this.ordersPage()?.content ?? [];
  }
  

  fetchMenu(id: string): void {
    this.menuService.getMenu(id).subscribe({
      next: (data) => { this.menu.set(data); },
      error: (err) => {
        console.error('Error fetching menu', err);
        this.error = 'Could not load menu details.';
      }
    });
  }

  updateSelectedOrderStatus(status: OrderStatus) {
    const filters = this.activeFilters();
    const isAll = filters.includes(OrderStatus.ALL);
    const matchesFilter = isAll || filters.includes(status);
    const orderId = this.selectedOrder()?.orderId;

    this.selectedOrder.update(order =>
      order ? { ...order, status } : null
    );
    
    this.ordersPage.update(page => {
      if (!page) return null;
      if(matchesFilter) {
        return {
          ...page,
          content: page.content.map(order =>
            order.orderId === orderId
              ? { ...order, status: status }
              : order
          )
        };
      };
      return {
        ...page,
        content: page.content.filter(o => o.orderId !== orderId),
        totalElements: page.totalElements - 1
      };
    });
  }

  goToLiveOrders(): void {
    this.router.navigate(['/menus/admin/550e8400-e29b-41d4-a716-446655440000/orders']);
  }

  onCompleteOrPrintOrder(updateOrderStatus: UpdateOrderStatusResponseDto) {
    this.updateSelectedOrderStatus(updateOrderStatus.status);
  }
}
