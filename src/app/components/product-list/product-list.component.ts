import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFormComponent } from '../product-form/product-form.component';
import { Product } from '../products/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, ProductFormComponent]
})
export class ProductListComponent {

  searchTerm: string = ''; // Para el buscador

  products: Product[] = [
    { name: 'Manzana Roja', description: 'Manzana roja y jugosa', category: 'Fruta', price: 3.5, quantity: 10, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
    { name: 'Banana', description: 'Banana amarilla', category: 'Fruta', price: 2.0, quantity: 12, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg' },
    { name: 'Naranja', description: 'Naranja dulce', category: 'Fruta', price: 4.0, quantity: 8, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg' }
  ];

  addProduct(product: Product) {
    this.products.push(product);
  }

  removeProduct(index: number) {
    if (index >= 0 && index < this.products.length) {
      this.products.splice(index, 1);
    }
  }

  trackByIndex(index: number, item: Product) {
    return index;
  }

  // Filtrado por nombre o categoría
  get filteredProducts(): Product[] {
    if (!this.searchTerm) return this.products;
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
