import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Page } from '../models/page.model';
import { AdminOrder, OrderStatus } from '../models/admin-order.model';
import { UpdateOrderStatusRequestDto } from '../models/dto/request/order.model.dto.request';
import { UpdateOrderStatusResponseDto } from '../models/dto/response/order.model.dto.response';

@Injectable({
  providedIn: 'root'
})
export class AdminOrderService {
  private apiUrl = 'http://127.0.0.1:8080/api/v1/menus/orders';

  constructor(private http: HttpClient) { }

  getOrders(startDate: string, endDate: string, page: number, size: number, status: OrderStatus[]): Observable<Page<AdminOrder>> {
    return this.http.get<Page<AdminOrder>>(`${this.apiUrl}/${startDate}/${endDate}/${page}/${size}/${status}`);
  }

  updateOrderStatus(request: UpdateOrderStatusRequestDto) {
    return this.http.put<UpdateOrderStatusResponseDto>(`${this.apiUrl}/status`, request);
  }
}
