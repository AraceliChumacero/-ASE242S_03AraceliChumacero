import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../products/product.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class ProductFormComponent {
  @Output() addProduct = new EventEmitter<Product>();

  newProduct: Product = {
    name: '',
    description: '',
    category: 'Fruta',
    price: 0,
    quantity: 1,
    imageUrl: ''
  };

  submitProduct() {
    if (
      !this.newProduct.name ||
      !this.newProduct.description ||
      !this.newProduct.category ||
      this.newProduct.price <= 0 ||
      this.newProduct.quantity <= 0 ||
      !this.newProduct.imageUrl
    ) {
      alert('Por favor complete todos los datos correctamente');
      return;
    }

    this.addProduct.emit({ ...this.newProduct });

    // Reset formulario
    this.newProduct = {
      name: '',
      description: '',
      category: 'Fruta',
      price: 0,
      quantity: 1,
      imageUrl: ''
    };
  }
}
