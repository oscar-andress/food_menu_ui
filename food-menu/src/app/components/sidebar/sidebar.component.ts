import { Component, inject, OnInit, signal } from '@angular/core';
import { Menu } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';
import { LayoutDashboard, LucideIconData, NotepadText, LucideAngularModule, CirclePlus, UtensilsCrossed } from 'lucide-angular';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarService } from '../../services/sidebar.service';
import { AdminUiStateService } from '../../services/admin-ui-state.service';
import { Btn } from "../btn/btn.component";

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [LucideAngularModule, Btn, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit{

  private menuService = inject(MenuService);
  private activatedRoute = inject(ActivatedRoute);
  private sidebarService = inject(SidebarService);
  private adminUiStateService = inject(AdminUiStateService);
  readonly NotepadText : LucideIconData = NotepadText;
  readonly LayoutDashboard : LucideIconData = LayoutDashboard;
  readonly CirclePlusIcon : LucideIconData = CirclePlus;
  readonly UtensilsCrossedIcon : LucideIconData = UtensilsCrossed;
  isMobileSidebarOpen = this.sidebarService.isMobileSidebarOpen;
  menu = signal<Menu | null>(null);
  error: string | null = null;

  ngOnInit() {
    const menuId = this.activatedRoute.snapshot.paramMap.get('menuId');
    if (menuId) {
      this.fetchMenu(menuId);
    } else {
      this.error = 'No menu ID provided.';
    }
  }

  toggleMobileSidebar() {
    this.sidebarService.toggle();
    this.adminUiStateService.resetPanels();
  }

  fetchMenu(id: string): void {
    this.menuService.getMenu(id).subscribe({
      next: (data) => { this.menu.set(data); },
      error: (err) => {
        console.error('Error fetching menu', err);
        this.error = 'Could not load menu details.';
      }
    });
  }
}
