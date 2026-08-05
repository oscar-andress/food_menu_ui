import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ChefHat, LucideIconData } from 'lucide-angular';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-top-header',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './top-header.component.html',
  styleUrl: './top-header.component.css'
})
export class TopHeaderComponent {
  /** Lucide icon object exposed to the template */
  readonly ChefHat: LucideIconData = ChefHat;
  
  /** Text shown in the center of the header */
  @Input() title: string = '';

  /** When true, shows a back arrow on the left instead of the hamburger icon */
  @Input() showBackButton: boolean = false;

  /** When true, shows the cart button on the right with an optional badge */
  @Input() showCartButton: boolean = false;

  /** Number displayed on the cart badge. Badge is hidden when 0 */
  @Input() cartCount: number = 0;

  /** Emitted when the left action (back or menu icon) is clicked */
  @Output() leftAction = new EventEmitter<void>();

  /** Emitted when the cart button is clicked */
  @Output() cartClick = new EventEmitter<void>();
}
