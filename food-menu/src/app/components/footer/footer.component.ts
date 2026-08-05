import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ChefHat, LucideAngularModule, LucideIconData, NotepadText } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {

  private router = inject(Router);
  readonly ChefHat: LucideIconData = ChefHat;
  readonly NotepadText: LucideIconData = NotepadText;
  @Input() orderCount: number = 0;
  activeItem: 'menu' | 'orders' = 'menu';

  constructor() {}

  goToOrders(): void {
    this.activeItem = 'orders';
    this.router.navigate(['/menus/orders']);
  }

  goToMenu(): void {
    this.activeItem = 'menu';
    this.router.navigate(['/menus/550e8400-e29b-41d4-a716-446655440000']);
  }
}
