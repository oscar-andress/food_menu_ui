import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { Menu } from '../../models/menu.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-menu-detail',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './menu-detail.component.html',
  styleUrl: './menu-detail.component.css'
})
export class MenuDetailComponent implements OnInit {
  menu: Menu | null = null;
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private menuService: MenuService
  ) {}

  ngOnInit(): void {
    const menuId = this.route.snapshot.paramMap.get('menuId');
    if (menuId) {
      this.fetchMenu(menuId);
    } else {
      this.error = 'No menu ID provided.';
      this.loading = false;
    }
  }

  fetchMenu(id: string): void {
    this.menuService.getMenu(id).subscribe({
      next: (data) => {
        this.menu = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching menu', err);
        this.error = 'Could not load menu details.';
        this.loading = false;
      }
    });
  }
}
