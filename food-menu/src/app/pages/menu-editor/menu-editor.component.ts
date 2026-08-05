import {
  Component,
  inject,
  OnInit,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  LucideAngularModule,
  Plus,
  Pencil,
  X,
  GripVertical,
  LucideIconData,
} from 'lucide-angular';

import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { TopBarComponent } from '../../components/top-bar/top-bar.component';
import { MenuService } from '../../services/menu.service';
import { MenuEditorService } from '../../services/menu-editor.service';
import { Menu, FoodType } from '../../models/menu.model';
import { FoodWithIngredients } from '../../models/food.model';
import { Ingredient } from '../../models/ingredient.model';
import { Page } from '../../models/page.model';
import { CreateFoodRequestDto } from '../../models/dto/request/create-food.dto.request';
import { PageHeader } from "../../components/page-header/page-header.component";
import { FilterChipComponent } from "../../components/filter-chip/filter-chip.component";
import { GridComponent } from '../../components/grid/grid.component';
import { CardComponent } from "../../components/card/card.component";
import { FoodService } from '../../services/food.service';

interface FoodForm {
  foodName: string;
  foodPrice: string;
  foodTypeId: string;
  active: boolean;
  ingredientInput: string;
  ingredientIds: string[];
  ingredientTags: string[];
}

@Component({
  selector: 'app-menu-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, SidebarComponent, TopBarComponent, PageHeader, FilterChipComponent, GridComponent, CardComponent],
  templateUrl: './menu-editor.component.html',
  styleUrl: './menu-editor.component.css',
})
export class MenuEditorComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private menuService = inject(MenuService);
  private menuEditorService = inject(MenuEditorService);
  private foodService = inject(FoodService);

  readonly PlusIcon: LucideIconData = Plus;
  readonly PencilIcon: LucideIconData = Pencil;
  readonly XIcon: LucideIconData = X;
  readonly GripIcon: LucideIconData = GripVertical;

  menu = signal<Menu | null>(null);
  activeCategory = signal<FoodType | null>(null);
  foodsPage = signal<Page<FoodWithIngredients> | null>(null);
  isLoading = signal<boolean>(false);
  isPanelOpen = signal<boolean>(false);
  isSaving = signal<boolean>(false);
  saveError = signal<string | null>(null);
  saveSuccess = signal<boolean>(false);
  error: string | null = null;
  currentPage = signal(0);
  totalPages = signal(0);
  selectedFoodTypeId = signal<string | null>(null);


  form: FoodForm = {
    foodName: '',
    foodPrice: '',
    foodTypeId: '',
    active: true,
    ingredientInput: '',
    ingredientIds: [],
    ingredientTags: [],
  };

  get foods(): FoodWithIngredients[] {
    return this.foodsPage()?.content ?? [];
  }

  get categories(): FoodType[] {
    return this.menu()?.foodTypes ?? [];
  }

  ngOnInit(): void {
    const menuId = this.route.snapshot.paramMap.get('menuId');
    if (menuId) {
      this.loadMenu(menuId);
    } else {
      this.error = 'No menu ID provided.';
    }
  }

  loadMenu(menuId: string): void {
    this.menuService.getMenu(menuId).subscribe({
      next: (data) => {
        this.menu.set(data);
        if (data.foodTypes?.length) {
          this.selectCategory(data.foodTypes[0]);
        }
      },
      error: () => {
        this.error = 'Could not load menu.';
      },
    });
  }

  selectCategory(category: FoodType) {
    this.activeCategory.set(category);
    this.foodsPage.set(null);
    this.selectedFoodTypeId.set(category.foodTypeId);
    this.loadFoods();
  }

  onClickCategory(categoryName: String) {
    const category = this.menu()?.foodTypes.find((c) => c.foodTypeName === categoryName);
    if (!category) return;
    this.selectCategory(category);
  }

  loadFoods(reset = false): void {
    if (this.isLoading()) return;

    const foodTypeId = this.selectedFoodTypeId();
    if (!foodTypeId) return;

    this.isLoading.set(true);
    const page = reset ? 0 : this.currentPage();

    this.menuEditorService.getFoods(foodTypeId, 0, 50).subscribe({
      next: (data) => {
        this.foodsPage.set(data);
        this.isLoading.set(false);
        this.totalPages.set(data.totalPages);
        this.currentPage.set(page + 1);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  tryLoad() {
    if (this.isLoading()) return;
    if (this.currentPage() >= this.foodsPage()!.totalPages) return;
    this.loadFoods();
  }

  selectType(foodTypeId: string): void {
    this.selectedFoodTypeId.set(foodTypeId);
    this.currentPage.set(0);
    this.foodsPage.set(null);
    this.loadFoods(true);
  }

  openAddPanel(): void {
    this.resetForm();
    this.form.foodTypeId = this.activeCategory()?.foodTypeId ?? '';
    this.isPanelOpen.set(true);
  }

  closePanel(): void {
    this.isPanelOpen.set(false);
    this.resetForm();
  }

  addIngredientTag(): void {
    const raw = this.form.ingredientInput.trim();
    if (!raw) return;

    // Accept UUID directly
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(raw)) {
      return; // silently ignore invalid UUIDs — UX hint shown in placeholder
    }

    if (!this.form.ingredientIds.includes(raw)) {
      this.form.ingredientIds = [...this.form.ingredientIds, raw];
      this.form.ingredientTags = [...this.form.ingredientTags, raw];
    }
    this.form.ingredientInput = '';
  }

  removeIngredient(id: string): void {
    this.form.ingredientIds = this.form.ingredientIds.filter((i) => i !== id);
    this.form.ingredientTags = this.form.ingredientTags.filter((i) => i !== id);
  }

  handleIngredientKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addIngredientTag();
    }
  }

  isFormValid(): boolean {
    const price = parseFloat(this.form.foodPrice);
    return (
      this.form.foodName.trim().length > 0 &&
      !isNaN(price) &&
      price > 0 &&
      this.form.foodTypeId.trim().length > 0 &&
      this.form.ingredientIds.length > 0
    );
  }

  saveFood(): void {
    if (!this.isFormValid() || this.isSaving()) return;

    this.isSaving.set(true);
    this.saveError.set(null);

    const request: CreateFoodRequestDto = {
      foodName: this.form.foodName.trim(),
      foodPrice: parseFloat(this.form.foodPrice).toFixed(2),
      foodTypeId: this.form.foodTypeId,
      active: this.form.active,
      ingredientIds: [...this.form.ingredientIds],
    };

    this.menuEditorService.createFood(request).subscribe({
      next: (created) => {
        this.isSaving.set(false);
        this.saveSuccess.set(true);
        // Reload the foods list for the current category
        const catId = this.activeCategory()?.foodTypeId;
        // if (catId) this.loadFoods(catId);
        if (catId) this.loadFoods();
        setTimeout(() => {
          this.saveSuccess.set(false);
          this.closePanel();
        }, 1200);
      },
      error: (err) => {
        this.isSaving.set(false);
        this.saveError.set('Could not save food item. Please check the details and try again.');
        console.error('Error creating food:', err);
      },
    });
  }

  shortId(id: string): string {
    return id.substring(0, 8) + '…';
  }

  private resetForm(): void {
    this.form = {
      foodName: '',
      foodPrice: '',
      foodTypeId: this.activeCategory()?.foodTypeId ?? '',
      active: true,
      ingredientInput: '',
      ingredientIds: [],
      ingredientTags: [],
    };
    this.saveError.set(null);
    this.saveSuccess.set(false);
  }

  getfoodIngredientNames(ingredients: Ingredient[]): string[] {
    return this.foodService.getfoodIngredientNames(ingredients);
  }
}
