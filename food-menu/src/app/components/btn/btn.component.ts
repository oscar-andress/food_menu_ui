import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideIconData, LucideAngularModule } from 'lucide-angular';

// Define allowed variants to ensure strict typing and design consistency
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

@Component({
  selector: 'app-btn',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './btn.component.html',
  styleUrl: './btn.component.css',
})
export class Btn {

  // Appearance
  @Input() variant: ButtonVariant = 'primary';
  @Input() icon?: LucideIconData; // Accepts Lucide icons
  
  // State and Behavior
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() class: string = '';
  @Input() disabled: boolean = false;
  @Input() isLoading: boolean = false; // Great for API calls

  // Event Emission
  @Output() onClick = new EventEmitter<MouseEvent>();

  handleClick(event: MouseEvent): void {
    // Prevent clicks if the button is disabled or loading
    if (!this.disabled && !this.isLoading) {
      this.onClick.emit(event);
    }
  }
}
