import { formatDate } from "@angular/common";
import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})

export class DatePickerService {
    
    isDatePickerOpen = signal<boolean>(false);

    toggle() {
        this.isDatePickerOpen.update(v => !v);
    }

    close() {
        this.isDatePickerOpen.set(false);
    }

    open() {
        this.isDatePickerOpen.set(true);
    }

    getFormattedDate(date: Date): string {
        return formatDate(date, 'dd-MM-yyyy', 'en-US');
    }
}