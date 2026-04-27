import { Routes } from '@angular/router';
import { MenuDetailComponent } from './pages/menu-detail/menu-detail.component';

export const routes: Routes = [
  { path: 'menus/:menuId', component: MenuDetailComponent }
];
