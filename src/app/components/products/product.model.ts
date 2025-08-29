// product.model.ts
export interface Product {
  name: string;        // Nombre del producto
  description: string; // Descripción breve
  category: string;    // Categoría (Fruta, Verdura, Bebida)
  price: number;       // Precio del producto
  quantity: number;    // Cantidad disponible o comprada
  imageUrl: string;    // URL de la imagen del producto
}
