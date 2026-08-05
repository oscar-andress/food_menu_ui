import { inject, Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})

export class SidebarService {
    
    isMobileSidebarOpen = signal<boolean>(false);

    toggle() {
        this.isMobileSidebarOpen.update(v => !v);
    }

    close() {
        this.isMobileSidebarOpen.set(false);
    }

    open() {
        this.isMobileSidebarOpen.set(true);
    }
}