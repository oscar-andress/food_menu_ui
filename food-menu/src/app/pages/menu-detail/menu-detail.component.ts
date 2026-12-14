import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { Menu } from '../../models/menu.model';
import { FoodWithIngredients } from '../../models/food.model';
import { FoodService } from '../../services/food.service';
import { OrderService } from '../../services/order.service';
import { Page } from '../../models/page.model';
import { TopHeaderComponent } from '../../components/top-header/top-header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll.directive';
import { LucideIconData, Plus } from 'lucide-angular';
import { GridComponent } from "../../components/grid/grid.component";
import { CardComponent } from "../../components/card/card.component";
import { Ingredient } from '../../models/ingredient.model';

@Component({
  selector: 'app-menu-detail',
  standalone: true,
  imports: [CommonModule, TopHeaderComponent, FooterComponent,
    InfiniteScrollDirective, GridComponent, CardComponent],
  templateUrl: './menu-detail.component.html',
  styleUrl: './menu-detail.component.css'
})
export class MenuDetailComponent implements OnInit {
  menu = signal<Menu | null>(null);
  loading = signal(true);
  error: string | null = null;
  selectedFoodTypeId = signal<string | null>(null);
  foods = signal<Page<FoodWithIngredients> | null>(null);
  currentPage = signal(0);
  totalPages = signal(0);
  isLoading = signal(false);
  cartCount = computed(() => this.orderService.orderDetailsCount());
  orderCount = computed(() => this.orderService.orderDetailsCount());
  readonly PlusIcon : LucideIconData = Plus;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private foodService: FoodService,
    public orderService: OrderService
  ) { }

  ngOnInit(): void {
    const menuId = this.route.snapshot.paramMap.get('menuId');
    if (menuId) {
      this.fetchMenu(menuId);
    } else {
      this.error = 'No menu ID provided.';
      this.loading.set(false);
    }
  }

  fetchMenu(id: string): void {
    this.menuService.getMenu(id).subscribe({
      next: (data) => {
        this.menu.set(data);
        this.loading.set(false);
        if (data.foodTypes.length > 0) {
          this.selectType(data.foodTypes[0].foodTypeId);
        }
      },
      error: (err) => {
        console.error('Error fetching menu', err);
        this.error = 'Could not load menu details.';
        this.loading.set(false);
      }
    });
  }

  selectType(foodTypeId: string): void {
    this.selectedFoodTypeId.set(foodTypeId);
    this.currentPage.set(0);
    this.foods.set(null);
    this.loadFoods(true);
  }

  loadFoods(reset = false) {

    if (this.isLoading()) return;

    const foodTypeId = this.selectedFoodTypeId();
    if (!foodTypeId) return;

    this.isLoading.set(true);
    const page = reset ? 0 : this.currentPage();

    this.foodService.getFoods(foodTypeId, page, 6).subscribe({
      next: (data) => {
        if (reset || !this.foods()) {
          this.foods.set(data);
        } else {
          this.foods.update(prev => ({
            ...data,
            content: [...prev!.content, ...data.content]
          }));
        }

        this.totalPages.set(data.totalPages);
        this.currentPage.set(page + 1);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.isLoading.set(false);
        console.error('Error fetching foods', err);
        this.error = 'Could not load foods.';
      }
    });
  }

  tryLoad() {
    if (this.isLoading()) return;
    if (this.currentPage() >= this.foods()!.totalPages) return;
    this.loadFoods();
  }

  reloadInitial() {
    console.log('Reload initial');
    if (!this.selectedFoodTypeId()) return;
    this.currentPage.set(0);
    this.foods.set(null);
    this.loadFoods(true);
  }

  addToCart(food: FoodWithIngredients): void {
    this.orderService.addItem(food);
  }

  goToOrders(): void {
    this.router.navigate(['/menus/orders']);
  }

  getfoodIngredientNames(ingredients: Ingredient[]): string[] {
    return this.foodService.getfoodIngredientNames(ingredients);
  }

}
