import { Component, inject } from '@angular/core';
import { SidebarService } from '../../services/sidebar.service';
import { AdminUiStateService } from '../../services/admin-ui-state.service';

@Component({
  selector: 'app-top-bar',
  imports: [],
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.css',
})
export class TopBarComponent {

    private sidebarService = inject(SidebarService);
    private adminUiStateService = inject(AdminUiStateService);
    
    toggleMobileSidebar(): void {
      this.sidebarService.toggle();
      this.adminUiStateService.resetPanels();
  }
}
