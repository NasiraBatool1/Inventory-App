import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, IonModal } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ListService } from '../services/list.service';
import { AddItemComponent } from '../add-item/add-item.component';
import { UpdateItemComponent } from '../update-item/update-item.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule, AddItemComponent, UpdateItemComponent],
})
export class HomePage implements OnInit {
openEditdModal() {
throw new Error('Method not implemented.');
}
  items: any[] = [];
  editingId: number | null = null;
  loading = false;
  showAddModal = false; // Controls Add Item modal
  showEditModal= false;


  constructor(private listService: ListService, private toastCtrl: ToastController) {}

  ngOnInit() {
    this.loadItems();
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color,
      position: 'bottom',
    });
    toast.present();
  }

  // Load items
  loadItems() {
    this.loading = true;
    this.listService.getAllItems().subscribe({
      next: (res) => {
        this.items = res || [];
        this.loading = false;
      },
      error: () => {
        this.showToast('Failed to load items', 'danger');
        this.loading = false;
      },
    });
  }


  selectedItem: any = null;

editItem(item: any) {
  this.selectedItem = item;
  this.showEditModal = true;
}

closeEditModal() {
  this.showEditModal = false;
  this.selectedItem = null;
}

updateItem(updatedItem: any) {
  // Update your item in the items array
  const index = this.items.findIndex(i => i.id === updatedItem.id);
  if (index > -1) this.items[index] = updatedItem;
}

  // Delete item
  deleteItem(id: number) {
    this.listService.deleteItem(id).subscribe({
      next: () => {
        this.showToast('Item deleted', 'warning');
        this.loadItems();
      },
      error: () => this.showToast('Failed to delete item', 'danger'),
    });
  }

  // Open Add Item modal
  openAddModal() {
    this.showAddModal = true;
  }

  // Close Add Item modal
  closeAddModal() {
    this.showAddModal = false;
  }

  // Reload list after adding
  reloadItems() {
    this.loadItems();
  }
}
