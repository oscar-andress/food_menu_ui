import { CommonModule } from '@angular/common';
import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { LucideAngularModule, LucideIconData, PencilLineIcon, Plus } from "lucide-angular";
import { Chip } from "../chip/chip.component";
import { Btn } from "../btn/btn.component";

@Component({
  selector: 'app-card',
  imports: [LucideAngularModule, CommonModule, Chip, Btn],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  readonly PencilIcon: LucideIconData = PencilLineIcon;
  readonly PlusIcon: LucideIconData = Plus;
  @Input() variant: string = '';
  @Input() altName: string = ''; 
  @Input() name: string = '';
  @Input() description: string = '';
  @Input() items: string[] = [];
  @Input() price: number = 0;
  @Input() addCardOpt: boolean = false;
  @Input() addCardOptName: string = '';
  @Output() onclick = new EventEmitter<void>();
  @Output() onAddToCart =  new EventEmitter<void>();

  addCard() {
    this.onclick.emit();
  }
  addToCart() {
    this.onAddToCart.emit();
  }

  isClient():boolean {
    return this.variant.includes('client');
  }
}
