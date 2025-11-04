import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ListService } from '../services/list.service';

@Component({
  selector: 'app-update-item',
  templateUrl: './update-item.component.html',
  styleUrls: ['./update-item.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
})
export class UpdateItemComponent {
  @Input() item: any;
  @Output() itemUpdated = new EventEmitter<void>();
  @Output() closeModal = new EventEmitter<void>();

  loading = false;

  constructor(private listService: ListService) {}

  updateItem() {
    if (!this.item.name || !this.item.price) return;

    this.loading = true;
    this.listService.updateItem(this.item.id, this.item).subscribe({
      next: () => {
        this.loading = false;
        this.itemUpdated.emit();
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
