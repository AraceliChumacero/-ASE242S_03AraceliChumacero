import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // 👈 muy importante
import { Product } from '../products/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],  // 👈 aquí debe estar FormsModule
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products: Product[] = [];

  newProduct: Product = {
    name: '',
    description: '',
    category: 'Fruta',
    price: 0,
    quantity: 0,
    imageUrl: ''
  };

  addProduct() {
    this.products.push({ ...this.newProduct });

    // Reiniciar el formulario
    this.newProduct = {
      name: '',
      description: '',
      category: 'Fruta',
      price: 0,
      quantity: 0,
      imageUrl: ''
    };
  }

  removeProduct(index: number) {
    this.products.splice(index, 1);
  }
}
