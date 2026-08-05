import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { AdminUiStateService } from '../../services/admin-ui-state.service';
import { CalendarDays, LucideIconData, LucideAngularModule } from 'lucide-angular';
import { formatDate } from '@angular/common';
import { DatePickerService } from '../../services/date-picker.service';
import { DatePicker } from '../../models/date-picker.model';

@Component({
  selector: 'app-date-picker',
  imports: [LucideAngularModule],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.css',
})
export class DatePickerComponent {

    private datePickerService = inject(DatePickerService);
    readonly CalendarDays : LucideIconData = CalendarDays;
    @Output() apply = new EventEmitter<DatePicker>();
    showDatePicker = this.datePickerService.isDatePickerOpen;
    startDate = signal<Date>(new Date(new Date().setDate(new Date().getDate() - 30)));
    endDate = signal<Date>(new Date());

    get startDateString(): string {
        return this.startDate().toISOString().split('T')[0];
    }

    get endDateString(): string {
        return this.endDate().toISOString().split('T')[0];
    }

    onStartDateChange(value: string): void {
        this.startDate.set(new Date(value + 'T00:00:00'));
    }

    onEndDateChange(value: string): void {
        this.endDate.set(new Date(value + 'T00:00:00'));
    }

    toggleDatePicker(): void {
        this.datePickerService.toggle();
    }

    getDisplayDateRange(): string {
        return `${formatDate(this.startDate(), 'dd/MM/yyyy', 'en-US')} - ${formatDate(this.endDate(), 'MM/dd/yyyy', 'en-US')}`;
    }
  
    applyDateRange(): void {
        this.datePickerService.toggle();
        const datePicker = {
            startDate: this.startDate(),
            endDate: this.endDate(),
        }
        this.apply.emit(datePicker);
    }

}
