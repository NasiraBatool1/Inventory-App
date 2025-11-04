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

  allItems: any[] = [];       // All items from API
  items: any[] = [];
  loading =false;
  showAddModal = false; // Controls Add Item modal
  showEditModal= false;
  selectedItem: any = null;


   batchSize = 10;
   currentIndex = 0;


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
      next: (res: any []) => {
        this.allItems = res || [];
        this.loadNextBatch();
        this.loading = false;
      },
      error: () => {
        this.showToast('Failed to load items', 'danger');
        this.loading = false;
      },
    });
  }

  // Load next batch for infinite scroll
  loadNextBatch(event?: any) {
    const nextBatch = this.allItems.slice(this.currentIndex, this.currentIndex + this.batchSize);
    this.items = [...this.items, ...nextBatch];
    this.currentIndex += nextBatch.length;

    if (event) event.target.complete();

    // Disable infinite scroll if no more items
    if (this.currentIndex >= this.allItems.length && event) {
      event.target.disabled = true;
    }
  }
    // Infinite scroll event
  loadMore(event: any) {
    setTimeout(() => this.loadNextBatch(event), 500); // small delay for spinner
  }




  // Called when Edit is clicked
  updateItem(item: any) {
    this.selectedItem = { ...item }; // make a copy
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedItem = null;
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
    this.items=[];
    this.currentIndex=0;
    this.loadItems();
  }
}
