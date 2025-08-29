import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; //  Importa esto
import { Product } from '../products/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule], //  agrega FormsModule aquí
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  // Lista inicial de productos
  products: Product[] = [
    {
      name: 'Manzana',
      description: 'Manzana Roja fresca y crujiente',
      category: 'Fruta',
      price: 3.5,
      quantity: 10,
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg'
    }
  ];

  // Producto en edición (formulario)
  newProduct: Product = {
    name: '',
    description: '',
    category: 'Fruta',
    price: 0,
    quantity: 0,
    imageUrl: ''
  };

  // Método para agregar producto
  addProduct() {
    if (!this.newProduct.name || !this.newProduct.description) {
      alert('Completa todos los campos');
      return;
    }

    this.products.push({ ...this.newProduct });

    // Reiniciar formulario
    this.newProduct = {
      name: '',
      description: '',
      category: 'Fruta',
      price: 0,
      quantity: 0,
      imageUrl: ''
    };
  }

  // Método para eliminar producto
  removeProduct(index: number) {
    this.products.splice(index, 1);
  }
}
