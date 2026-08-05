import { Routes } from '@angular/router';
import { MenuDetailComponent } from './pages/menu-detail/menu-detail.component';
import { Orders } from './pages/orders/orders.component';
import { AdminOrders } from './pages/admin-orders/admin-orders.component';
import { MenuEditorComponent } from './pages/menu-editor/menu-editor.component';

export const routes: Routes = [
  { path: 'menus/orders', component: Orders },
  { path: 'menus/admin/:menuId/orders', component: AdminOrders },
  { path: 'menus/admin/:menuId/editor', component: MenuEditorComponent },
  { path: 'menus/:menuId', component: MenuDetailComponent },
];
