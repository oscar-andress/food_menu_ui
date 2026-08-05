import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})

export class DatePickerService {
    
    activeFilters = signal<any[]>([]);

}