import { Component, EventEmitter, Input, OnChanges, OnInit, Output, signal, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-filter-chip',
  imports: [],
  templateUrl: './filter-chip.component.html',
  styleUrl: './filter-chip.component.css',
})
export class FilterChipComponent<T> implements OnInit, OnChanges {

    @Input({ required: true }) filterOptions: T[] = [];
    @Input() allValue?: T;
    @Output() onClick = new EventEmitter<T[]>();
    activeFilters = signal<T[]>([]);

    ngOnInit(): void {
        if (this.allValue) this.activeFilters.set([this.allValue]);
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['allValue'] && this.allValue !== undefined) {
            this.activeFilters.set([this.allValue]);
        }
    }

    setFilter(filter: T) {
        if (this.allValue === 'ALL') {
            this.handleFilterWithAll(filter);
            return;
        }
        this.activeFilters.set([filter]);
        this.onClick.emit(this.activeFilters());
    }

    private handleFilterWithAll(filter: T) {
        this.activeFilters.update(filters => {
            if (filter === this.allValue) return [filter];
            const withoutAll = filters.filter(f => f !== this.allValue);
            if (withoutAll.includes(filter)) {
                const withoutDuplicates = filters.filter(f => f !== filter);
                return withoutDuplicates.length > 0 ? withoutDuplicates : [this.allValue as T];
            }
            return [...withoutAll, filter];
        });
        this.onClick.emit(this.activeFilters());
    }
}
