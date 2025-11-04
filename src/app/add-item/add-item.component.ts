import { Component, EventEmitter, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ListService } from '../services/list.service';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class AddItemComponent {
  @Output() itemAdded = new EventEmitter<void>();
  @Output() closeModal = new EventEmitter<void>();

  newItem = { name: '', price: '' };
  loading = false;

  constructor(private listService: ListService) {}

  addItem() {
    if (!this.newItem.name || !this.newItem.price) return;

    this.loading = true;
    this.listService.addItem(this.newItem).subscribe({
      next: () => {
        this.loading = false;
        this.itemAdded.emit();
        this.closeModal.emit();
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  cancel() {
    this.closeModal.emit();
  }
}
