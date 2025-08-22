// src/app/tarjeta/tarjeta.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // IMPORTA CommonModule

@Component({
  selector: 'app-tarjeta',
  standalone: true,          // Componente standalone
  imports: [CommonModule],   // AGREGA CommonModule aquí
  templateUrl: './tarjeta.component.html',
  styleUrls: ['./tarjeta.component.css']
})
export class TarjetaComponent {
  nombre: string = 'Araceli Chumacero Rodríguez';
  carrera: string = 'Análisis de Sistemas Empresariales';
  edad: number = 21;
  correo: string = 'araceli.Chumacero.rodriguez@vallegrande.edu.pe';
  foto: string = 'https://i.pinimg.com/originals/c1/4f/a3/c14fa32aca5e828d3cbd795ce83b1701.jpg';

  mostrarInfoExtra: boolean = false;
  fondoOscuro: boolean = false;

  hobbies: string[] = ['Leer', 'Correr', 'Viajar'];
  skills: string[] = ['Angular', 'HTML', 'CSS'];

  toggleInfo() {
    this.mostrarInfoExtra = !this.mostrarInfoExtra;
  }

  cambiarColorFondo() {
    this.fondoOscuro = !this.fondoOscuro;
  }
}
