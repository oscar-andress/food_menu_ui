import { inject, Injectable, signal } from "@angular/core";
import { AdminOrder } from "../models/admin-order.model";
import { DatePickerService } from "./date-picker.service";

@Injectable({
  providedIn: 'root'
})
export class AdminUiStateService {
    private datePickerService = inject(DatePickerService);
    selectedOrder = signal<AdminOrder | null>(null);
    showDatePicker = this.datePickerService.isDatePickerOpen;

    resetPanels() {
        this.selectedOrder.set(null);
        this.showDatePicker.set(false);
    }
}