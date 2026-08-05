import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chip',
  imports: [],
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.css',
})
export class Chip {
  @Input() items: string[] = []
}
